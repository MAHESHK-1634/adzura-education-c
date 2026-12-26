import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CalendarCheck2 } from 'lucide-react';
import { Button } from '../../components/common/Button';
import {
  BOOKING_COURSE_OPTIONS,
  STATES,
  STREAM_TO_BOOKING_COURSE,
} from '../../data/courses';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { AdminSelect } from '../components/AdminControls';
import { useAdminData } from '../context/AdminContext';

const QUALIFICATION_OPTIONS = [
  'Class 12 Appearing',
  'Class 12 Completed',
  'Diploma Holder',
  'Undergraduate / Graduate',
  'Parent / Guardian Enquiring',
];

export function AdminBookingCreate() {
  useDocumentMeta({
    title: 'New Counselling Booking',
    description: 'Create a new student counselling request in Adzura Admin Portal.',
  });

  const navigate = useNavigate();
  const { addBooking, colleges } = useAdminData();

  const [form, setForm] = useState({
    studentName: '',
    nativeCity: '',
    mobileNumber: '',
    email: '',
    currentQualification: 'Class 12 Completed',
    preferredCollege: '',
    preferredDistrict: '',
    preferredCourse: 'Engineering',
    preferredState: 'Tamil Nadu',
    preferredDate: new Date().toISOString().slice(0, 10),
    status: 'Scheduled',
    purpose: '',
    notes: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.mobileNumber.trim() || !form.nativeCity.trim()) {
      setError('Student Name, Native City, and Mobile Number are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await addBooking({
        ...form,
        studentName: form.studentName.trim(),
        nativeCity: form.nativeCity.trim(),
        mobileNumber: form.mobileNumber.trim(),
        email: form.email.trim(),
        preferredCollege: form.preferredCollege.trim(),
        preferredDistrict: form.preferredDistrict.trim(),
        purpose: form.purpose.trim(),
        notes: form.notes.trim(),
      });
      navigate('/admin/bookings');
    } catch (err) {
      setError(err?.message || 'Unable to save booking right now.');
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-5 border-b border-border">
        <Link
          to="/admin/bookings"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal hover:text-navy transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Counselling Bookings
        </Link>
        <h1 className="mt-2 font-heading text-2xl sm:text-[28px] font-extrabold text-navy">
          Add Counselling Booking
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate">
          Record a phone or walk-in student counselling appointment matching the customer booking fields.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-border bg-surface p-5 sm:p-8 shadow-card space-y-5"
      >
        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              Student Name *
            </label>
            <input
              required
              type="text"
              value={form.studentName}
              onChange={(e) => setForm({ ...form, studentName: e.target.value })}
              placeholder="Enter student full name"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              Native City *
            </label>
            <input
              required
              type="text"
              value={form.nativeCity}
              onChange={(e) => setForm({ ...form, nativeCity: e.target.value })}
              placeholder="Enter native city or town"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              Mobile Number *
            </label>
            <input
              required
              type="tel"
              value={form.mobileNumber}
              onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
              placeholder="+91 9XXXXXXXXX"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              Email Address *
            </label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="student@example.com"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
              Current Qualification
            </label>
            <AdminSelect
              value={form.currentQualification}
              ariaLabel="Current Qualification"
              onChange={(e) => setForm({ ...form, currentQualification: e.target.value })}
            >
              {QUALIFICATION_OPTIONS.map((q) => (
                <option key={q} value={q}>{q}</option>
              ))}
            </AdminSelect>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              Preferred College
            </label>
            <input
              type="text"
              list="admin-college-suggestions"
              value={form.preferredCollege}
              onChange={(e) => {
                const value = e.target.value;
                const matched = colleges.find(
                  (c) => c.name.toLowerCase() === value.trim().toLowerCase()
                );
                if (matched) {
                  setForm((prev) => ({
                    ...prev,
                    preferredCollege: matched.name,
                    preferredDistrict: matched.district || prev.preferredDistrict,
                    preferredState: matched.state || prev.preferredState,
                    preferredCourse: STREAM_TO_BOOKING_COURSE[matched.stream] || prev.preferredCourse,
                  }));
                } else {
                  setForm((prev) => ({ ...prev, preferredCollege: value }));
                }
              }}
              placeholder="Type or select college to auto-fill district & course"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 focus:border-teal focus:outline-none"
            />
            <datalist id="admin-college-suggestions">
              {colleges.map((c) => (
                <option key={c.id || c.slug} value={c.name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              College District
            </label>
            <input
              type="text"
              value={form.preferredDistrict}
              onChange={(e) => setForm({ ...form, preferredDistrict: e.target.value })}
              placeholder="Auto-filled or enter district"
              className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border px-3.5 py-2 focus:border-teal focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
              Preferred Course
            </label>
            <AdminSelect
              value={form.preferredCourse}
              ariaLabel="Preferred Course"
              onChange={(e) => setForm({ ...form, preferredCourse: e.target.value })}
            >
              {BOOKING_COURSE_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </AdminSelect>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
              Preferred State
            </label>
            <AdminSelect
              value={form.preferredState}
              ariaLabel="Preferred State"
              onChange={(e) => setForm({ ...form, preferredState: e.target.value })}
            >
              {STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
              <option value="Open to Any">Open to Any</option>
            </AdminSelect>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
              Preferred Date
            </label>
            <input
              type="date"
              value={form.preferredDate}
              onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
              className="w-full min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
              Initial Status
            </label>
            <AdminSelect
              value={form.status}
              ariaLabel="Initial Status"
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="Pending">Pending</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
            </AdminSelect>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              Purpose of Counselling
            </label>
            <textarea
              rows={3}
              value={form.purpose}
              onChange={(e) => setForm({ ...form, purpose: e.target.value })}
              placeholder="Summarize cutoff scores, course questions, or campus shortlist goals..."
              className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 focus:border-teal focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-navy">
              Internal Counsellor Notes
            </label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Optional internal notes..."
              className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 focus:border-teal focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4 border-t border-border">
          <Button to="/admin/bookings" variant="outline" size="md" className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md" disabled={saving} className="w-full sm:w-auto">
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            {saving ? 'Saving...' : 'Save Counselling Booking'}
          </Button>
        </div>
      </form>
    </div>
  );
}
