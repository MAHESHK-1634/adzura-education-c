import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  Phone,
  Save,
  Trash2,
  User,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { GmailIcon } from '../../components/common/GmailIcon';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { StatusBadge } from '../components/StatusBadge';
import { useAdminData } from '../context/AdminContext';

const STATUS_OPTIONS = ['Unread', 'Followed Up', 'Archived'];

export function AdminEnquiryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enquiries, updateEnquiry, deleteEnquiry } = useAdminData();

  const enquiry = enquiries.find((e) => e.id === id);

  useDocumentMeta({
    title: enquiry ? `${enquiry.fullName} | Enquiry Details` : 'Enquiry Not Found',
    description: 'Detailed contact enquiry in Adzura Admin Portal.',
  });

  const [notesDraft, setNotesDraft] = useState(enquiry?.notes || '');
  const [savingNotes, setSavingNotes] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!enquiry) {
    return (
      <EmptyState
        title="Enquiry Not Found"
        description="This contact enquiry may have been deleted."
        actionLabel="Back to Enquiries"
        onAction={() => navigate('/admin/enquiries')}
      />
    );
  }

  const handleSaveNotes = async (e) => {
    e.preventDefault();
    setSavingNotes(true);
    await updateEnquiry(enquiry.id, { notes: notesDraft });
    setSavingNotes(false);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handleDelete = async () => {
    await deleteEnquiry(enquiry.id);
    navigate('/admin/enquiries');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
        <div>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal hover:text-navy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Contact Enquiries
          </Link>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            <h1 className="font-heading text-2xl sm:text-[28px] font-extrabold text-navy">
              {enquiry.fullName}
            </h1>
            <StatusBadge status={enquiry.status} />
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate tabular-nums">
            Enquiry ID: {enquiry.id} • Received on {enquiry.createdAt}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            href={`tel:${enquiry.mobileNumber.replace(/\s+/g, '')}`}
            variant="outline"
            size="sm"
          >
            <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
            Call {enquiry.mobileNumber}
          </Button>
          <Button href={`mailto:${enquiry.email}`} variant="primary" size="sm">
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white p-0.5">
              <GmailIcon className="h-full w-full" />
            </span>
            Reply Email
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-6">
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="font-heading text-base font-extrabold text-navy">
              Sender Contact &amp; Message
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-sm">
              <div className="rounded-xl bg-soft p-3.5 border border-border">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate">
                  <User className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  Full Name
                </p>
                <p className="mt-1 font-bold text-navy">{enquiry.fullName}</p>
              </div>
              <div className="rounded-xl bg-soft p-3.5 border border-border">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate">
                  <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  Mobile Number
                </p>
                <p className="mt-1 font-bold text-navy tabular-nums">{enquiry.mobileNumber}</p>
              </div>
              <div className="rounded-xl bg-soft p-3.5 border border-border">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate">
                  <GraduationCap className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  Course Interest
                </p>
                <p className="mt-1 font-bold text-teal">{enquiry.courseInterest}</p>
              </div>
            </div>

            <div className="rounded-xl bg-soft p-3.5 border border-border text-sm">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate">
                <GmailIcon className="h-3.5 w-3.5 shrink-0" />
                Email Address
              </p>
              <p className="mt-1 font-semibold text-navy break-all">{enquiry.email}</p>
            </div>

            <div className="rounded-2xl border border-border bg-ivory p-4 space-y-1.5">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Enquiry Message
              </p>
              <p className="text-sm text-navy leading-relaxed whitespace-pre-line">
                {enquiry.message}
              </p>
            </div>
          </section>

          <form
            onSubmit={handleSaveNotes}
            className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card space-y-4"
          >
            <h2 className="font-heading text-base font-extrabold text-navy">
              Counsellor Follow-Up Notes
            </h2>
            <textarea
              rows={4}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Document callback response, shared resources, or next follow-up date..."
              className="w-full rounded-xl border border-border bg-soft/50 p-3.5 text-sm text-navy focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              {savedFeedback ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Follow-up notes saved
                </span>
              ) : (
                <span className="text-xs text-slate">Internal notes for counsellor reference.</span>
              )}
              <Button type="submit" variant="primary" size="sm" disabled={savingNotes}>
                <Save className="h-4 w-4" aria-hidden="true" />
                {savingNotes ? 'Saving...' : 'Save Notes'}
              </Button>
            </div>
          </form>
        </div>

        <aside className="xl:col-span-4 space-y-5">
          <section className="rounded-2xl bg-navy p-5 sm:p-6 text-white shadow-card space-y-4">
            <h2 className="font-heading text-base font-extrabold text-white">
              Enquiry Status
            </h2>
            <div className="grid grid-cols-3 xl:grid-cols-1 gap-2">
              {STATUS_OPTIONS.map((statusOption) => {
                const active = enquiry.status === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    onClick={() => updateEnquiry(enquiry.id, { status: statusOption })}
                    className={`flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F5B942] text-[#0F1F3D] shadow-xs'
                        : 'bg-white/10 text-white hover:bg-white/18'
                    }`}
                  >
                    <span>{statusOption}</span>
                    {active && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-red-200 bg-surface p-5 shadow-card space-y-3">
            <h2 className="font-heading text-sm font-extrabold text-red-700">
              Delete Enquiry
            </h2>
            <p className="text-xs text-slate">
              Remove this message from the inbox list.
            </p>
            {confirmDelete ? (
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </Button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Delete Enquiry
              </button>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
