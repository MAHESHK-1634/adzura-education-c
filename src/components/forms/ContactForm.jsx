import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  User,
} from 'lucide-react';
import { BOOKING_COURSE_OPTIONS } from '../../data/courses';
import { useCompanyInfo } from '../../hooks/useCompanyInfo';
import { submitContactEnquiry } from '../../services/firebaseService';
import { validateContactForm } from '../../utils/validation';
import {
  buildContactWhatsAppNotification,
  buildWhatsAppChatUrl,
  openWhatsAppNotification,
} from '../../utils/whatsapp';
import { Button } from '../common/Button';
import { GmailIcon } from '../common/GmailIcon';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

const INITIAL_CONTACT = {
  fullName: '',
  mobileNumber: '',
  email: '',
  courseInterest: '',
  message: '',
};

const QUICK_TOPICS = [
  {
    label: 'MBA / Management',
    text: 'I would like guidance on MBA / PGDM admissions, entrance exams, and B-school shortlisting.',
  },
  {
    label: 'Law & Agriculture',
    text: 'Please guide me on 5-year / 3-year Law admissions and B.Sc. Agriculture / TNAU pathways.',
  },
  {
    label: 'Arts & Science',
    text: 'I am looking for college shortlisting and admissions guidance for Arts, Science & Commerce.',
  },
  {
    label: 'Cutoff & College Shortlist',
    text: 'I would like cutoff guidance and help comparing colleges based on my preferred course and district.',
  },
];

export function ContactForm({ defaultCourse = '' }) {
  const companyInfo = useCompanyInfo();
  const [formData, setFormData] = useState({
    ...INITIAL_CONTACT,
    courseInterest: defaultCourse,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [whatsAppNotice, setWhatsAppNotice] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleQuickTopic = (topicText) => {
    setFormData((prev) => ({
      ...prev,
      message: prev.message?.trim() ? `${prev.message.trim()}\n${topicText}` : topicText,
    }));
    if (errors.message) {
      setErrors((prev) => ({ ...prev, message: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      await submitContactEnquiry(formData);
      const adminPhone =
        companyInfo.contacts.whatsappPhone || companyInfo.contacts.primaryPhone;
      const waMessage = buildContactWhatsAppNotification(formData);
      const waUrl = buildWhatsAppChatUrl(adminPhone, waMessage);
      const launchResult = openWhatsAppNotification(waUrl);

      setSubmittedRecord({ ...formData });
      setWhatsAppNotice({
        url: launchResult.url,
        opened: launchResult.opened,
        message: waMessage,
        adminPhone,
      });
      setErrors({});
    } catch (err) {
      setSubmitError(
        err?.message ||
          `Unable to send message right now. Please call us at ${companyInfo.contacts.primaryPhone}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_CONTACT);
    setErrors({});
    setSubmitError('');
    setSubmittedRecord(null);
    setWhatsAppNotice(null);
  };

  const inputClass = (field, withIcon = true) =>
    `w-full min-h-[46px] rounded-xl border bg-ivory/60 ${
      withIcon ? 'pl-10 pr-4' : 'px-4'
    } py-2.5 text-sm text-navy placeholder:text-slate-light focus:bg-surface focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? 'border-red-600 focus:ring-red-200'
        : 'border-border focus:border-teal focus:ring-teal/20'
    }`;

  if (submittedRecord) {
    return (
      <div
        className="rounded-3xl border border-teal/35 bg-surface p-6 sm:p-8 shadow-card"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-soft text-teal">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-2xl font-extrabold text-navy">
          Enquiry Received
        </h3>
        <p className="mt-2 text-sm text-slate leading-relaxed">
          Thank you, <strong className="text-navy">{submittedRecord.fullName}</strong>. Your enquiry has been saved and a WhatsApp notification message has been prepared for our counsellor ({whatsAppNotice?.adminPhone}).
        </p>

        {whatsAppNotice && (
          <div className="mt-5 rounded-2xl border border-[#BFE6D1] bg-[#F2FBF6] p-4 space-y-3">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#115E3B]">
              <WhatsAppIcon className="h-5 w-5 shrink-0 mt-0.5" />
              <p>
                {whatsAppNotice.opened
                  ? 'WhatsApp was opened automatically with your enquiry details. Tap Send inside WhatsApp to deliver your notification.'
                  : 'Your browser prevented WhatsApp from opening automatically. Tap the button below to open WhatsApp and send your notification directly to our counsellor.'}
              </p>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-[#D8EFE2] bg-white px-3.5 py-2.5 font-sans text-xs text-navy leading-relaxed">
              {whatsAppNotice.message}
            </pre>
          </div>
        )}

        <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-soft p-4 border border-border text-sm">
          <div>
            <dt className="text-slate">Mobile Number</dt>
            <dd className="font-semibold text-navy tabular-nums">
              {submittedRecord.mobileNumber}
            </dd>
          </div>
          <div>
            <dt className="text-slate">Email</dt>
            <dd className="font-semibold text-navy break-all">{submittedRecord.email}</dd>
          </div>
          <div>
            <dt className="text-slate">Course Interest</dt>
            <dd className="font-semibold text-navy">{submittedRecord.courseInterest}</dd>
          </div>
          <div>
            <dt className="text-slate">Message</dt>
            <dd className="font-medium text-navy">{submittedRecord.message}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {whatsAppNotice?.url && (
            <Button
              href={whatsAppNotice.url}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="w-full sm:w-auto !bg-[#15803D] !text-white hover:!bg-[#166534]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Send on WhatsApp Now
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
          <Button variant="outline" size="lg" onClick={handleReset} className="w-full sm:w-auto">
            <RotateCcw className="h-4 w-4 text-teal" aria-hidden="true" />
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border border-t-4 border-t-teal bg-surface p-6 sm:p-8 shadow-card space-y-5"
    >
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-navy">
            Send Us a Message
          </h3>
          <p className="mt-1 text-sm text-slate">
            Share your academic question and preferred stream below.
          </p>
        </div>
        <span className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-soft text-teal">
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label htmlFor="contact-fullName" className="block text-xs font-bold uppercase tracking-wider text-navy">
            Full Name <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <User
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
              aria-hidden="true"
            />
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputClass('fullName')}
            />
          </div>
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-mobileNumber" className="block text-xs font-bold uppercase tracking-wider text-navy">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <Phone
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
              aria-hidden="true"
            />
            <input
              id="contact-mobileNumber"
              name="mobileNumber"
              type="tel"
              inputMode="tel"
              value={formData.mobileNumber}
              onChange={handleChange}
              placeholder="+91 9XXXXXXXXX"
              className={inputClass('mobileNumber')}
            />
          </div>
          {errors.mobileNumber && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.mobileNumber}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-navy">
            Email Address <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <GmailIcon
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4"
            />
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="student@example.com"
              className={inputClass('email')}
            />
          </div>
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-courseInterest" className="block text-xs font-bold uppercase tracking-wider text-navy">
            Course Interest <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <BookOpen
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
              aria-hidden="true"
            />
            <select
              id="contact-courseInterest"
              name="courseInterest"
              value={formData.courseInterest}
              onChange={handleChange}
              className={`${inputClass('courseInterest')} appearance-none pr-10 cursor-pointer`}
            >
              <option value="">Select a course stream</option>
              {BOOKING_COURSE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate"
              aria-hidden="true"
            />
          </div>
          {errors.courseInterest && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.courseInterest}</p>
          )}
        </div>
      </div>

      {/* Quick Topic Helpers */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-navy">
            Message <span className="text-red-600">*</span>
          </label>
          <span className="text-[11px] font-medium text-slate">Quick fill:</span>
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic.label}
              type="button"
              onClick={() => handleQuickTopic(topic.text)}
              className="rounded-full border border-border bg-soft px-3 py-1 text-xs font-semibold text-navy hover:border-teal hover:bg-teal-soft hover:text-teal transition-colors cursor-pointer"
            >
              + {topic.label}
            </button>
          ))}
        </div>

        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your Class 12 stream, questions, or colleges you want to compare..."
          className={`mt-2.5 ${inputClass('message', false)}`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
        )}
      </div>

      {submitError && (
        <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
          {submitError}
        </p>
      )}

      <p className="flex items-center gap-2 text-xs text-slate">
        <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
        <span>
          Submitting saves your enquiry and automatically prepares a WhatsApp notification to our counsellor.
        </span>
      </p>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full sm:w-auto">
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? 'Sending...' : 'Submit Enquiry'}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleReset}
          className="w-full sm:w-auto"
        >
          <RotateCcw className="h-4 w-4 text-teal" aria-hidden="true" />
          Reset
        </Button>
      </div>
    </form>
  );
}
