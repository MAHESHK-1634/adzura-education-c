/**
 * Security utilities for admin authentication, lockout protection,
 * URL sanitization, and safe CSV export.
 */

const DEFAULT_ADMIN_EMAIL =
  import.meta.env?.VITE_ADMIN_EMAIL || 'adzuraeducationalservice@gmail.com';

// SHA-256 digest of default admin passphrase (override via VITE_ADMIN_PASSWORD_HASH)
const DEFAULT_PASSWORD_HASH =
  import.meta.env?.VITE_ADMIN_PASSWORD_HASH ||
  '6282f5beeb0192167760e44d747253928e10a6c70a2ee0df803d45e7ac45e94d';

const LOCKOUT_KEY = 'adzura_admin_lockout_v1';
const SESSION_KEY = 'adzura_admin_session_v1';
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000; // 60 seconds cooldown
export const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes inactivity timeout

function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

export async function hashTextSha256(text) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  throw new Error('Secure Web Crypto context (HTTPS or localhost) is required for sign-in.');
}

export async function verifyAdminCredentials(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const expectedEmail = DEFAULT_ADMIN_EMAIL.trim().toLowerCase();
  const passwordHash = await hashTextSha256(String(password || ''));

  const emailMatches = constantTimeEqual(normalizedEmail, expectedEmail);
  const hashMatches = constantTimeEqual(passwordHash, DEFAULT_PASSWORD_HASH.toLowerCase());
  return emailMatches && hashMatches;
}

export function getLockoutState() {
  try {
    const raw = sessionStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { attempts: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw);
    if (parsed.lockedUntil && Date.now() >= parsed.lockedUntil) {
      sessionStorage.removeItem(LOCKOUT_KEY);
      return { attempts: 0, lockedUntil: 0 };
    }
    return {
      attempts: Number(parsed.attempts) || 0,
      lockedUntil: Number(parsed.lockedUntil) || 0,
    };
  } catch {
    return { attempts: 0, lockedUntil: 0 };
  }
}

export function recordFailedAttempt() {
  const current = getLockoutState();
  const nextAttempts = current.attempts + 1;
  const lockedUntil = nextAttempts >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : 0;
  try {
    sessionStorage.setItem(
      LOCKOUT_KEY,
      JSON.stringify({ attempts: nextAttempts, lockedUntil })
    );
  } catch {
    // Ignore storage quota errors
  }
  return {
    attempts: nextAttempts,
    remainingAttempts: Math.max(MAX_ATTEMPTS - nextAttempts, 0),
    lockedUntil,
  };
}

export function clearFailedAttempts() {
  try {
    sessionStorage.removeItem(LOCKOUT_KEY);
  } catch {
    // Ignore
  }
}

export function saveAdminSession(email) {
  try {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        email,
        lastActive: Date.now(),
      })
    );
  } catch {
    // Ignore
  }
}

export function loadAdminSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.lastActive || Date.now() - parsed.lastActive > IDLE_TIMEOUT_MS) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function touchAdminSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ ...parsed, lastActive: Date.now() })
    );
  } catch {
    // Ignore
  }
}

export function clearAdminSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}

/**
 * Only allows http:, https:, or relative local asset paths for images.
 */
export function sanitizeImageUrl(url) {
  const value = String(url || '').trim();
  if (!value) return '';
  if (value.startsWith('/') || value.startsWith('./') || value.startsWith('data:image/')) {
    return value;
  }
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Escapes CSV formula-injection characters (=, +, -, @, tab, CR).
 */
export function sanitizeCsvCell(cell) {
  const raw = String(cell ?? '');
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}
