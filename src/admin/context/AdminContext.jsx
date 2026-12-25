import { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../../config/firebase';
import { COMPANY_INFO } from '../../data/company';
import {
  batchImportColleges,
  deleteBookingDoc,
  deleteCollegeDoc,
  deleteEnquiryDoc,
  saveCollegeDoc,
  saveCompanySettings,
  subscribeBookings,
  subscribeColleges,
  subscribeCompanySettings,
  subscribeEnquiries,
  submitCounsellingBooking,
  updateBookingDoc,
  updateEnquiryDoc,
  uploadCollegeImageFile,
} from '../../services/firebaseService';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured);
  const [dataLoading, setDataLoading] = useState(false);
  const [adminUser, setAdminUser] = useState({
    name: COMPANY_INFO.counsellor.displayName,
    email: COMPANY_INFO.contacts.email,
    role: 'Lead Counsellor & Administrator',
  });

  const [bookings, setBookings] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [companyInfo, setCompanyInfo] = useState(COMPANY_INFO);

  // Listen to Firebase Auth session state
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      setIsAuthenticated(false);
      return () => {};
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setIsAuthenticated(true);
        setAdminUser({
          name: firebaseUser.displayName || COMPANY_INFO.counsellor.displayName,
          email: firebaseUser.email || COMPANY_INFO.contacts.email,
          role: 'Lead Counsellor & Administrator',
        });
      } else {
        setIsAuthenticated(false);
        setBookings([]);
        setEnquiries([]);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Live Firestore subscriptions when signed in
  useEffect(() => {
    if (!isAuthenticated || !isFirebaseConfigured) return () => {};

    setDataLoading(true);
    const unsubBookings = subscribeBookings(
      (items) => {
        setBookings(items);
        setDataLoading(false);
      },
      () => setDataLoading(false)
    );
    const unsubEnquiries = subscribeEnquiries((items) => setEnquiries(items));
    const unsubColleges = subscribeColleges((items) => setColleges(items));
    const unsubSettings = subscribeCompanySettings((info) => setCompanyInfo(info));

    return () => {
      unsubBookings();
      unsubEnquiries();
      unsubColleges();
      unsubSettings();
    };
  }, [isAuthenticated]);

  const loginAdmin = async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      return {
        ok: false,
        message: 'Authentication service is currently unavailable.',
      };
    }

    try {
      await signInWithEmailAndPassword(auth, String(email || '').trim(), password);
      return { ok: true };
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/too-many-requests') {
        return {
          ok: false,
          message: 'Too many failed sign-in attempts. Please wait a moment and try again.',
        };
      }
      if (code === 'auth/operation-not-allowed') {
        return {
          ok: false,
          message: 'Email/Password sign-in is currently disabled.',
        };
      }
      if (code === 'auth/invalid-email') {
        return {
          ok: false,
          message: 'Please enter a valid email address.',
        };
      }
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found' ||
        code === 'auth/wrong-password'
      ) {
        return {
          ok: false,
          message: 'Invalid administrator email or password.',
        };
      }
      return {
        ok: false,
        message: err?.message || 'Unable to sign in right now.',
      };
    }
  };

  const resetAdminPassword = async (email) => {
    if (!isFirebaseConfigured || !auth) {
      return { ok: false, message: 'Password reset service is currently unavailable.' };
    }
    const cleanEmail = String(email || '').trim();
    if (!cleanEmail) {
      return { ok: false, message: 'Enter your administrator email first.' };
    }
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      return {
        ok: true,
        message: `Password reset email sent to ${cleanEmail}. Check your inbox (and spam folder).`,
      };
    } catch (err) {
      return {
        ok: false,
        message: err?.message || 'Unable to send password reset email.',
      };
    }
  };

  const logoutAdmin = async () => {
    if (auth) {
      await signOut(auth);
    }
    setIsAuthenticated(false);
  };

  // Bookings actions
  const updateBooking = async (id, patch) => {
    await updateBookingDoc(id, patch);
  };

  const addBooking = async (entry) => {
    await submitCounsellingBooking({
      ...entry,
      consent: true,
    });
  };

  const deleteBooking = async (id) => {
    await deleteBookingDoc(id);
  };

  // Enquiries actions
  const updateEnquiry = async (id, patch) => {
    await updateEnquiryDoc(id, patch);
  };

  const deleteEnquiry = async (id) => {
    await deleteEnquiryDoc(id);
  };

  // Colleges actions
  const saveCollege = async (collegeData) => {
    return saveCollegeDoc(collegeData);
  };

  const importCollegesCatalog = async (catalogList) => {
    const existingSlugs = colleges.map((c) => c.slug).filter(Boolean);
    return batchImportColleges(catalogList, existingSlugs);
  };

  const deleteCollege = async (id) => {
    await deleteCollegeDoc(id);
  };

  const uploadCollegeImage = async (file, slugPrefix) => {
    return uploadCollegeImageFile(file, slugPrefix);
  };

  // Settings actions
  const saveCompanyProfile = async (nextCompanyInfo) => {
    await saveCompanySettings(nextCompanyInfo);
    setCompanyInfo(nextCompanyInfo);
  };

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        authLoading,
        dataLoading,
        firebaseConfigured: isFirebaseConfigured,
        adminUser,
        loginAdmin,
        resetAdminPassword,
        logoutAdmin,
        bookings,
        updateBooking,
        addBooking,
        deleteBooking,
        enquiries,
        updateEnquiry,
        deleteEnquiry,
        colleges,
        saveCollege,
        importCollegesCatalog,
        deleteCollege,
        uploadCollegeImage,
        companyInfo,
        saveCompanyProfile,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdminData must be used inside AdminProvider');
  }
  return ctx;
}
