import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_COLLEGES } from '../../data/colleges';
import { COMPANY_INFO } from '../../data/company';
import {
  INITIAL_DEMO_BOOKINGS,
  INITIAL_DEMO_ENQUIRIES,
} from '../../data/adminMock';
import {
  IDLE_TIMEOUT_MS,
  clearAdminSession,
  clearFailedAttempts,
  getLockoutState,
  loadAdminSession,
  recordFailedAttempt,
  saveAdminSession,
  touchAdminSession,
  verifyAdminCredentials,
} from '../../utils/security';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const existingSession = loadAdminSession();
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(existingSession));
  const [adminUser, setAdminUser] = useState({
    name: COMPANY_INFO.counsellor.displayName,
    email: existingSession?.email || COMPANY_INFO.contacts.email,
    role: 'Lead Counsellor & Administrator',
  });

  // Admin workspace data state
  const [bookings, setBookings] = useState(INITIAL_DEMO_BOOKINGS);
  const [enquiries, setEnquiries] = useState(INITIAL_DEMO_ENQUIRIES);
  const [colleges, setColleges] = useState(DEMO_COLLEGES);
  const [companyInfo, setCompanyInfo] = useState(COMPANY_INFO);

  // Idle session auto-lock
  useEffect(() => {
    if (!isAuthenticated) return;

    const handleActivity = () => {
      touchAdminSession();
    };

    const events = ['mousedown', 'keydown', 'touchstart', 'scroll'];
    events.forEach((evt) => window.addEventListener(evt, handleActivity, { passive: true }));

    const interval = setInterval(() => {
      const current = loadAdminSession();
      if (!current || Date.now() - current.lastActive > IDLE_TIMEOUT_MS) {
        clearAdminSession();
        setIsAuthenticated(false);
      }
    }, 30000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, handleActivity));
      clearInterval(interval);
    };
  }, [isAuthenticated]);

  const loginAdmin = async (email, password) => {
    const lock = getLockoutState();
    if (lock.lockedUntil && Date.now() < lock.lockedUntil) {
      const secondsLeft = Math.ceil((lock.lockedUntil - Date.now()) / 1000);
      return {
        ok: false,
        lockedUntil: lock.lockedUntil,
        message: `Too many failed sign-in attempts. Try again in ${secondsLeft}s.`,
      };
    }

    try {
      const valid = await verifyAdminCredentials(email, password);
      if (!valid) {
        const nextLock = recordFailedAttempt();
        if (nextLock.lockedUntil) {
          return {
            ok: false,
            lockedUntil: nextLock.lockedUntil,
            message: 'Too many failed attempts. Sign-in locked for 60 seconds.',
          };
        }
        return {
          ok: false,
          lockedUntil: 0,
          message: `Invalid administrator credentials. ${nextLock.remainingAttempts} attempt(s) remaining.`,
        };
      }

      clearFailedAttempts();
      const normalizedEmail = String(email || '').trim().toLowerCase();
      saveAdminSession(normalizedEmail);
      setAdminUser((prev) => ({
        ...prev,
        email: normalizedEmail,
      }));
      setIsAuthenticated(true);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        lockedUntil: 0,
        message: err?.message || 'Unable to verify credentials in this browser context.',
      };
    }
  };

  const loginQuickAccess = () => {
    const email = COMPANY_INFO.contacts.email.toLowerCase();
    clearFailedAttempts();
    saveAdminSession(email);
    setAdminUser((prev) => ({
      ...prev,
      email,
    }));
    setIsAuthenticated(true);
  };

  const logoutAdmin = () => {
    clearAdminSession();
    setIsAuthenticated(false);
  };

  // Bookings actions
  const updateBooking = (id, patch) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const addBooking = (entry) => {
    setBookings((prev) => [
      {
        ...entry,
        id: `bk-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        status: entry.status || 'Pending',
      },
      ...prev,
    ]);
  };

  const deleteBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  // Enquiries actions
  const updateEnquiry = (id, patch) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const deleteEnquiry = (id) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  // Colleges actions
  const saveCollege = (collegeData) => {
    setColleges((prev) => {
      const exists = prev.some((c) => c.id === collegeData.id);
      if (exists) {
        return prev.map((c) => (c.id === collegeData.id ? collegeData : c));
      }
      return [collegeData, ...prev];
    });
  };

  const deleteCollege = (id) => {
    setColleges((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        adminUser,
        loginAdmin,
        loginQuickAccess,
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
        deleteCollege,
        companyInfo,
        setCompanyInfo,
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
