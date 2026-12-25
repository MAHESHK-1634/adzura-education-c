import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { Button } from '../../components/common/Button';
import { COMPANY_INFO } from '../../data/company';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { getLockoutState } from '../../utils/security';
import { useAdminData } from '../context/AdminContext';

export function AdminLogin() {
  useDocumentMeta({
    title: 'Admin Sign In',
    description: 'Secure administrator access for Adzura Educational Service.',
  });

  const { loginAdmin, loginQuickAccess } = useAdminData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [lockSeconds, setLockSeconds] = useState(() => {
    const lock = getLockoutState();
    return lock.lockedUntil && lock.lockedUntil > Date.now()
      ? Math.ceil((lock.lockedUntil - Date.now()) / 1000)
      : 0;
  });

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = setInterval(() => {
      const lock = getLockoutState();
      if (!lock.lockedUntil || Date.now() >= lock.lockedUntil) {
        setLockSeconds(0);
      } else {
        setLockSeconds(Math.ceil((lock.lockedUntil - Date.now()) / 1000));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [lockSeconds]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (lockSeconds > 0) return;

    if (!email.trim() || !password) {
      setError('Please enter your administrator email and password.');
      return;
    }

    setSubmitting(true);
    setError('');
    const result = await loginAdmin(email, password);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message);
      if (result.lockedUntil && result.lockedUntil > Date.now()) {
        setLockSeconds(Math.ceil((result.lockedUntil - Date.now()) / 1000));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F1F3D] via-[#152B52] to-[#085E69] px-4 py-6 sm:py-10 flex items-center justify-center">
      <div className="w-full max-w-md space-y-4 sm:space-y-5">
        <div className="animate-modal-pop rounded-3xl bg-surface p-5 sm:p-8 shadow-2xl border border-white/20">
          <div className="flex flex-col items-center text-center pb-4 sm:pb-5 border-b border-border">
            <img
              src={adzuraLogo}
              alt={`${COMPANY_INFO.name} crest`}
              className="h-20 sm:h-24 w-auto object-contain"
            />
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-teal">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Protected Admin Portal
            </span>
            <h1 className="mt-3 font-heading text-xl sm:text-2xl font-extrabold text-navy">
              Administrator Sign In
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate">
              Sign in with authorised credentials to access bookings, enquiries, colleges, and settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-navy"
              >
                Administrator Email
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={lockSeconds > 0}
                  className="w-full min-h-[44px] rounded-xl border border-border bg-soft/60 pl-10 pr-4 py-2 text-sm text-navy focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15 disabled:opacity-60"
                  placeholder="Enter administrator email"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-navy"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={lockSeconds > 0}
                  className="w-full min-h-[44px] rounded-xl border border-border bg-soft/60 pl-10 pr-11 py-2 text-sm text-navy focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15 disabled:opacity-60"
                  placeholder="Enter administrator password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate hover:text-navy cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {lockSeconds > 0 && (
              <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2.5 text-xs font-semibold text-amber-800">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Sign-in temporarily locked for {lockSeconds}s due to multiple failed attempts.
                </span>
              </div>
            )}

            {error && lockSeconds === 0 && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting || lockSeconds > 0}
              className="w-full"
            >
              {submitting ? 'Verifying...' : 'Sign In Securely'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>

          <div className="mt-3">
            <Button
              type="button"
              variant="gold"
              size="md"
              onClick={loginQuickAccess}
              className="w-full !bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f] font-bold"
            >
              Quick Login as {COMPANY_INFO.counsellor.name} (Temporary)
            </Button>
          </div>

          <div className="mt-5 pt-4 border-t border-border flex items-start gap-2 text-[11px] text-slate">
            <ShieldCheck className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Protected by rate limiting, encrypted credential verification, and automatic inactivity lock.
            </span>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-[#F5B942] transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Customer Website
          </Link>
        </div>
      </div>
    </div>
  );
}
