import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../config/firebase';
import { optimizeCloudinaryUrl } from '../config/media';
import { COMPANY_INFO } from '../data/company';

const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim() || 'lp96ggxk';
const CLOUDINARY_FOLDER =
  import.meta.env.VITE_CLOUDINARY_FOLDER?.trim() || 'education';
const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim() || 'education';

function formatTimestampDate(value, fallbackDate = '') {
  if (!value) return fallbackDate || new Date().toISOString().slice(0, 10);
  if (typeof value === 'string') return value;
  if (typeof value?.toDate === 'function') {
    return value.toDate().toISOString().slice(0, 10);
  }
  return fallbackDate || new Date().toISOString().slice(0, 10);
}

function requireFirestore() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Database service is currently unavailable.');
  }
  return db;
}

// ==========================================
// COLLEGES (Firestore `colleges` collection)
// ==========================================

export function subscribeColleges(onData, onError) {
  if (!isFirebaseConfigured || !db) {
    onData([]);
    return () => {};
  }

  const q = query(collection(db, 'colleges'), orderBy('name', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((snap) => ({
        id: snap.id,
        ...snap.data(),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function fetchCollegeBySlug(slug) {
  const firestore = requireFirestore();
  const q = query(
    collection(firestore, 'colleges'),
    where('slug', '==', slug),
    limit(1)
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const first = snap.docs[0];
  return { id: first.id, ...first.data() };
}

export async function saveCollegeDoc(collegeData) {
  const firestore = requireFirestore();
  const { id, ...fields } = collegeData;
  const payload = {
    ...fields,
    updatedAt: serverTimestamp(),
  };

  if (id) {
    await setDoc(doc(firestore, 'colleges', id), payload, { merge: true });
    return id;
  }

  const created = await addDoc(collection(firestore, 'colleges'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return created.id;
}

export async function batchImportColleges(collegeList, existingSlugs = []) {
  const firestore = requireFirestore();
  const seenSlugs = new Set((existingSlugs || []).filter(Boolean));
  const pending = [];

  for (const item of collegeList || []) {
    if (!item?.slug || seenSlugs.has(item.slug)) continue;
    seenSlugs.add(item.slug);
    pending.push(item);
  }

  if (pending.length === 0) {
    return { added: 0, skipped: (collegeList || []).length };
  }

  const CHUNK_SIZE = 400;
  for (let i = 0; i < pending.length; i += CHUNK_SIZE) {
    const chunk = pending.slice(i, i + CHUNK_SIZE);
    const batch = writeBatch(firestore);
    for (const college of chunk) {
      const ref = doc(firestore, 'colleges', college.slug);
      batch.set(
        ref,
        {
          ...college,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
    await batch.commit();
  }

  return {
    added: pending.length,
    skipped: (collegeList || []).length - pending.length,
  };
}

export async function deleteCollegeDoc(id) {
  const firestore = requireFirestore();
  await deleteDoc(doc(firestore, 'colleges', id));
}

export async function uploadCollegeImageFile(file, slugPrefix = 'college') {
  const safePrefix = String(slugPrefix || 'college')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 60);
  const publicId = `${safePrefix}-${Date.now()}`;
  const uploadEndpoint = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

  // 1. Try authenticated server-signed upload via /api/cloudinary-sign
  try {
    const idToken = auth?.currentUser ? await auth.currentUser.getIdToken() : '';
    const signRes = await fetch('/api/cloudinary-sign', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
      },
      body: JSON.stringify({ publicId }),
    });

    if (signRes.ok) {
      const signData = await signRes.json();
      const signedForm = new FormData();
      signedForm.append('file', file);
      signedForm.append('api_key', signData.apiKey);
      signedForm.append('timestamp', String(signData.timestamp));
      signedForm.append('signature', signData.signature);
      signedForm.append('folder', CLOUDINARY_FOLDER);
      if (signData.publicId) {
        signedForm.append('public_id', signData.publicId);
      }

      const cloudRes = await fetch(uploadEndpoint, {
        method: 'POST',
        body: signedForm,
      });
      const cloudJson = await cloudRes.json();
      if (!cloudRes.ok) {
        throw new Error(cloudJson?.error?.message || 'Signed image upload failed.');
      }
      return optimizeCloudinaryUrl(cloudJson.secure_url);
    }
  } catch {
    // Fall through to unsigned upload preset when /api/cloudinary-sign is unavailable locally
  }

  // 2. Direct unsigned upload into the `education` folder
  const unsignedForm = new FormData();
  unsignedForm.append('file', file);
  unsignedForm.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  unsignedForm.append('folder', CLOUDINARY_FOLDER);
  unsignedForm.append('public_id', publicId);

  const response = await fetch(uploadEndpoint, {
    method: 'POST',
    body: unsignedForm,
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
        'Image upload could not be completed. Please try again or select a preset photo.'
    );
  }

  return optimizeCloudinaryUrl(data.secure_url);
}

// ==========================================
// COUNSELLING BOOKINGS (`bookings` collection)
// ==========================================

export async function submitCounsellingBooking(formValues) {
  const firestore = requireFirestore();
  const createdDate = new Date().toISOString().slice(0, 10);

  const docRef = await addDoc(collection(firestore, 'bookings'), {
    studentName: formValues.studentName.trim(),
    nativeCity: formValues.nativeCity?.trim() || '',
    mobileNumber: formValues.mobileNumber.trim(),
    email: formValues.email?.trim() || '',
    currentQualification: formValues.currentQualification,
    preferredCollege: formValues.preferredCollege?.trim() || '',
    preferredDistrict: formValues.preferredDistrict?.trim() || '',
    preferredCourse: formValues.preferredCourse,
    preferredState: formValues.preferredState,
    preferredDate: formValues.preferredDate,
    purpose: formValues.purpose.trim(),
    consent: Boolean(formValues.consent),
    status: formValues.status || 'Pending',
    notes: formValues.notes?.trim() || '',
    createdDate,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}

export function subscribeBookings(onData, onError) {
  if (!isFirebaseConfigured || !db) {
    onData([]);
    return () => {};
  }

  const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((snap) => {
        const data = snap.data();
        return {
          id: snap.id,
          ...data,
          createdAt: formatTimestampDate(data.createdAt, data.createdDate),
        };
      });
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function updateBookingDoc(id, patch) {
  const firestore = requireFirestore();
  await updateDoc(doc(firestore, 'bookings', id), {
    ...patch,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteBookingDoc(id) {
  const firestore = requireFirestore();
  await deleteDoc(doc(firestore, 'bookings', id));
}

// ==========================================
// CONTACT ENQUIRIES (`enquiries` collection)
// ==========================================

export async function submitContactEnquiry(formValues) {
  const firestore = requireFirestore();
  const createdDate = new Date().toISOString().slice(0, 10);

  const docRef = await addDoc(collection(firestore, 'enquiries'), {
    fullName: formValues.fullName.trim(),
    mobileNumber: formValues.mobileNumber.trim(),
    email: formValues.email.trim(),
    courseInterest: formValues.courseInterest,
    message: formValues.message.trim(),
    status: 'Unread',
    notes: '',
    createdDate,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}

export function subscribeEnquiries(onData, onError) {
  if (!isFirebaseConfigured || !db) {
    onData([]);
    return () => {};
  }

  const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((snap) => {
        const data = snap.data();
        return {
          id: snap.id,
          ...data,
          createdAt: formatTimestampDate(data.createdAt, data.createdDate),
        };
      });
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function updateEnquiryDoc(id, patch) {
  const firestore = requireFirestore();
  await updateDoc(doc(firestore, 'enquiries', id), {
    ...patch,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteEnquiryDoc(id) {
  const firestore = requireFirestore();
  await deleteDoc(doc(firestore, 'enquiries', id));
}

// ==========================================
// COMPANY SETTINGS (`settings/company`)
// ==========================================

export function subscribeCompanySettings(onData, onError) {
  if (!isFirebaseConfigured || !db) {
    onData(COMPANY_INFO);
    return () => {};
  }

  return onSnapshot(
    doc(db, 'settings', 'company'),
    (snap) => {
      if (!snap.exists()) {
        onData(COMPANY_INFO);
        return;
      }
      const saved = snap.data();
      onData({
        ...COMPANY_INFO,
        ...saved,
        counsellor: {
          ...COMPANY_INFO.counsellor,
          ...(saved.counsellor || {}),
        },
        contacts: {
          ...COMPANY_INFO.contacts,
          ...(saved.contacts || {}),
        },
        socials: {
          ...COMPANY_INFO.socials,
          ...(saved.socials || {}),
        },
      });
    },
    (error) => {
      if (onError) onError(error);
      onData(COMPANY_INFO);
    }
  );
}

export async function saveCompanySettings(companyPayload) {
  const firestore = requireFirestore();
  await setDoc(
    doc(firestore, 'settings', 'company'),
    {
      ...companyPayload,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
