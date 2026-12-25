import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { Button } from '../../components/common/Button';
import { LoadingState } from '../../components/common/LoadingState';
import { COMPANY_INFO } from '../../data/company';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useAdminData } from '../context/AdminContext';

export function AdminLogin() {
  useDocumentMeta({
    title: 'Admin Sign In',
    description: 'Secure administrator access for Adzura Educational Service.',
  });

  const { loginAdmin, resetAdminPassword, authLoading, firebaseConfigured } = useAdminData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0F1F3D] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <LoadingState message="Checking administrator session..." />
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter your administrator email and password.');
      return;
    }

    setSubmitting(true);
    setError('');
    setNotice('');
    const result = await loginAdmin(email, password);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message);
    }
  };

  const handlePasswordReset = async () => {
    setSendingReset(true);
    setError('');
    setNotice('');
    const result = await resetAdminPassword(email);
    setSendingReset(false);
    if (result.ok) {
      setNotice(result.message);
    } else {
      setError(result.message);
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
              Sign in with authorised administrator credentials to manage bookings, enquiries, colleges, and settings.
            </p>
          </div>

          {!firebaseConfigured && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">Portal Configuration Pending</p>
                <p className="mt-0.5 leading-relaxed">
                  Service configuration is unavailable right now. Please verify portal environment settings.
                </p>
              </div>
            </div>
          )}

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
                  className="w-full min-h-[44px] rounded-xl border border-border bg-soft/60 pl-10 pr-4 py-2 text-sm text-navy focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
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
                  className="w-full min-h-[44px] rounded-xl border border-border bg-soft/60 pl-10 pr-11 py-2 text-sm text-navy focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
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

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            {notice && (
              <p className="rounded-xl bg-teal-soft border border-teal/25 px-3 py-2 text-xs font-medium text-teal">
                {notice}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting}
              className="w-full"
            >
              {submitting ? 'Signing In...' : 'Sign In Securely'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <div className="text-right">
              <button
                type="button"
                onClick={handlePasswordReset}
                disabled={sendingReset}
                className="text-xs font-semibold text-teal hover:text-navy hover:underline disabled:opacity-50 cursor-pointer"
              >
                {sendingReset ? 'Sending reset link...' : 'Forgot password? Send reset email'}
              </button>
            </div>
          </form>

          <div className="mt-5 pt-4 border-t border-border flex items-start gap-2 text-[11px] text-slate">
            <ShieldCheck className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Protected by encrypted session authentication and server-enforced access control.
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
