import { useEffect, useState } from 'react';
import { CheckCircle2, Database, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { AdminPageHeader } from '../components/AdminPageHeader';
import { useAdminData } from '../context/AdminContext';

export function AdminSettings() {
  useDocumentMeta({
    title: 'Company Settings',
    description: 'Manage Adzura Educational Service profile details and session security.',
  });

  const { companyInfo, saveCompanyProfile, adminUser, logoutAdmin } = useAdminData();
  const [form, setForm] = useState({
    name: companyInfo.name,
    tagline: companyInfo.tagline || '',
    taglineTamil: companyInfo.taglineTamil || '',
    counsellorName: companyInfo.counsellor.name,
    qualification: companyInfo.counsellor.qualification,
    primaryPhone: companyInfo.contacts.primaryPhone,
    secondaryPhone: companyInfo.contacts.secondaryPhone,
    whatsappPhone:
      companyInfo.contacts.whatsappPhone || companyInfo.contacts.primaryPhone,
    email: companyInfo.contacts.email,
    description: companyInfo.description,
    shortIntro: companyInfo.shortIntro,
  });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setForm({
      name: companyInfo.name,
      tagline: companyInfo.tagline || '',
      taglineTamil: companyInfo.taglineTamil || '',
      counsellorName: companyInfo.counsellor.name,
      qualification: companyInfo.counsellor.qualification,
      primaryPhone: companyInfo.contacts.primaryPhone,
      secondaryPhone: companyInfo.contacts.secondaryPhone,
      whatsappPhone:
        companyInfo.contacts.whatsappPhone || companyInfo.contacts.primaryPhone,
      email: companyInfo.contacts.email,
      description: companyInfo.description,
      shortIntro: companyInfo.shortIntro,
    });
  }, [companyInfo]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveError('');
    try {
      await saveCompanyProfile({
        ...companyInfo,
        name: form.name.trim(),
        tagline: form.tagline.trim() || companyInfo.tagline,
        taglineTamil: form.taglineTamil.trim() || companyInfo.taglineTamil,
        counsellor: {
          ...companyInfo.counsellor,
          name: form.counsellorName.trim(),
          qualification: form.qualification.trim(),
          displayName: `${form.counsellorName.trim()}, ${form.qualification.trim()}`,
        },
        contacts: {
          ...companyInfo.contacts,
          primaryPhone: form.primaryPhone.trim(),
          primaryPhoneHref: `tel:${form.primaryPhone.replace(/\s+/g, '')}`,
          secondaryPhone: form.secondaryPhone.trim(),
          secondaryPhoneHref: `tel:${form.secondaryPhone.replace(/\s+/g, '')}`,
          whatsappPhone: form.whatsappPhone.trim() || form.primaryPhone.trim(),
          email: form.email.trim(),
          emailHref: `mailto:${form.email.trim()}`,
        },
        description: form.description.trim(),
        shortIntro: form.shortIntro.trim(),
      });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (err) {
      setSaveError(err?.message || 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Brand & Contacts"
        title="Consultancy Settings"
        description="Manage company and counsellor details displayed across the website header, About page, Contact page, and footer."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="xl:col-span-8 rounded-2xl border border-border bg-surface p-4 sm:p-6 shadow-card space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Company Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Counsellor Name
              </label>
              <input
                type="text"
                value={form.counsellorName}
                onChange={(e) => setForm({ ...form, counsellorName: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Qualification
              </label>
              <input
                type="text"
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Primary Phone
              </label>
              <input
                type="text"
                value={form.primaryPhone}
                onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy tabular-nums focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Secondary Phone
              </label>
              <input
                type="text"
                value={form.secondaryPhone}
                onChange={(e) => setForm({ ...form, secondaryPhone: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy tabular-nums focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Admin WhatsApp Number (Notifications)
              </label>
              <input
                type="text"
                value={form.whatsappPhone}
                onChange={(e) => setForm({ ...form, whatsappPhone: e.target.value })}
                placeholder="+91 91599 40109"
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy tabular-nums focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Official Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy focus:border-teal focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                English Slogan
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 text-sm text-navy focus:border-teal focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Tamil Slogan
              </label>
              <input
                type="text"
                value={form.taglineTamil}
                onChange={(e) => setForm({ ...form, taglineTamil: e.target.value })}
                className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 font-tamil text-sm text-navy focus:border-teal focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Company Description (About &amp; Intro)
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2 text-sm text-navy focus:border-teal focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
            {saveError ? (
              <span className="text-xs font-semibold text-red-600">{saveError}</span>
            ) : savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Company profile saved to database
              </span>
            ) : (
              <span className="text-xs text-slate">
                Keep verified contact details consistent across all customer pages.
              </span>
            )}

            <Button type="submit" variant="primary" size="md" disabled={saving} className="w-full sm:w-auto">
              {saving ? 'Saving...' : 'Save Company Profile'}
            </Button>
          </div>
        </form>

        {/* Session & Security Protection Card */}
        <aside className="xl:col-span-4 rounded-2xl bg-navy p-5 sm:p-6 text-white shadow-card space-y-4">
          <h2 className="font-heading text-base font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
            Portal Security Controls
          </h2>
          <p className="text-xs text-footer-text leading-relaxed">
            Signed in as: <strong className="text-white">{adminUser.email}</strong>
          </p>

          <ul className="space-y-2.5 text-xs">
            <li className="flex items-start gap-2.5 rounded-xl bg-white/8 border border-white/10 p-3">
              <Lock className="h-4 w-4 text-[#F5B942] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">Encrypted Session Auth</p>
                <p className="text-footer-text mt-0.5">
                  Administrator sessions are verified via secure token authentication.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl bg-white/8 border border-white/10 p-3">
              <Database className="h-4 w-4 text-[#F5B942] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">Protected Data Access</p>
                <p className="text-footer-text mt-0.5">
                  Bookings, enquiries, and college directory edits require active sign-in.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl bg-white/8 border border-white/10 p-3">
              <ShieldCheck className="h-4 w-4 text-[#F5B942] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">Input &amp; Export Sanitization</p>
                <p className="text-footer-text mt-0.5">
                  URL validation and spreadsheet formula escaping enabled.
                </p>
              </div>
            </li>
          </ul>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={logoutAdmin}
            className="w-full !border-white/25 !bg-white/10 !text-white hover:!bg-red-500/25 hover:!border-red-400"
          >
            <Lock className="h-3.5 w-3.5 text-[#F5B942]" aria-hidden="true" />
            Lock &amp; Sign Out Now
          </Button>
        </aside>
      </div>
    </div>
  );
}
