import { useState } from 'react';
import { CalendarCheck2, CheckCircle2, ExternalLink, MessageCircle, RotateCcw } from 'lucide-react';
import { BOOKING_COURSE_OPTIONS, STATES } from '../../data/courses';
import { useCompanyInfo } from '../../hooks/useCompanyInfo';
import { submitCounsellingBooking } from '../../services/firebaseService';
import { validateBookingForm } from '../../utils/validation';
import {
  buildBookingWhatsAppNotification,
  buildWhatsAppChatUrl,
  openWhatsAppNotification,
} from '../../utils/whatsapp';
import { Button } from '../common/Button';

const INITIAL_BOOKING = {
  studentName: '',
  parentName: '',
  mobileNumber: '',
  email: '',
  currentQualification: '',
  preferredCourse: '',
  preferredState: '',
  preferredDate: '',
  preferredTime: '',
  purpose: '',
  consent: false,
};

const QUALIFICATION_OPTIONS = [
  'Class 12 Appearing',
  'Class 12 Completed',
  'Diploma Holder',
  'Undergraduate / Graduate',
  'Parent / Guardian Enquiring',
];

const TIME_PREFERENCES = [
  'Morning Preference (10:00 AM – 12:30 PM)',
  'Afternoon Preference (2:00 PM – 4:30 PM)',
  'Evening Preference (5:00 PM – 7:00 PM)',
];

export function BookingForm({ initialCourse = '', initialState = '', initialPurpose = '' }) {
  const companyInfo = useCompanyInfo();
  const [formData, setFormData] = useState({
    ...INITIAL_BOOKING,
    preferredCourse: initialCourse,
    preferredState: initialState,
    purpose: initialPurpose,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [bookingPreview, setBookingPreview] = useState(null);
  const [whatsAppNotice, setWhatsAppNotice] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      await submitCounsellingBooking(formData);
      const adminPhone =
        companyInfo.contacts.whatsappPhone || companyInfo.contacts.primaryPhone;
      const waMessage = buildBookingWhatsAppNotification(formData);
      const waUrl = buildWhatsAppChatUrl(adminPhone, waMessage);
      const launchResult = openWhatsAppNotification(waUrl);

      setBookingPreview({ ...formData });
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
          `Unable to submit booking right now. Please call us directly at ${companyInfo.contacts.primaryPhone}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_BOOKING);
    setErrors({});
    setSubmitError('');
    setBookingPreview(null);
    setWhatsAppNotice(null);
  };

  const inputClass = (field) =>
    `mt-1.5 w-full min-h-[46px] rounded-xl border bg-surface px-4 py-2.5 text-sm sm:text-base text-navy placeholder:text-slate-light focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-600 focus:ring-red-200'
        : 'border-border focus:border-teal focus:ring-teal/20'
    }`;

  if (bookingPreview) {
    return (
      <div
        className="rounded-3xl border border-teal/35 bg-surface p-6 sm:p-10 shadow-card"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-soft text-teal">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-2xl font-extrabold text-navy">
          Counselling Request Submitted
        </h3>
        <p className="mt-2 text-sm text-slate leading-relaxed">
          Thank you for booking a session with Adzura Educational Service. Your request has been saved and a WhatsApp notification message has been prepared for our counsellor (
          <strong className="text-navy">{whatsAppNotice?.adminPhone || companyInfo.contacts.primaryPhone}</strong>).
        </p>

        {whatsAppNotice && (
          <div className="mt-5 rounded-2xl border border-[#BFE6D1] bg-[#F2FBF6] p-4 space-y-3">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#115E3B]">
              <MessageCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#15803D]" aria-hidden="true" />
              <p>
                {whatsAppNotice.opened
                  ? 'WhatsApp opened automatically with your counselling details. Tap Send inside WhatsApp to deliver your notification.'
                  : 'Your browser prevented WhatsApp from opening automatically. Tap the button below to open WhatsApp and send your notification directly to our counsellor.'}
              </p>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-[#D8EFE2] bg-white px-3.5 py-2.5 font-sans text-xs text-navy leading-relaxed">
              {whatsAppNotice.message}
            </pre>
          </div>
        )}

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-soft p-5 border border-border text-sm">
          <div>
            <dt className="text-slate">Student Name</dt>
            <dd className="font-semibold text-navy">{bookingPreview.studentName}</dd>
          </div>
          {bookingPreview.parentName && (
            <div>
              <dt className="text-slate">Parent Name</dt>
              <dd className="font-semibold text-navy">{bookingPreview.parentName}</dd>
            </div>
          )}
          <div>
            <dt className="text-slate">Mobile Number</dt>
            <dd className="font-semibold text-navy tabular-nums">
              {bookingPreview.mobileNumber}
            </dd>
          </div>
          {bookingPreview.email && (
            <div>
              <dt className="text-slate">Email Address</dt>
              <dd className="font-semibold text-navy break-all">{bookingPreview.email}</dd>
            </div>
          )}
          <div>
            <dt className="text-slate">Current Qualification</dt>
            <dd className="font-semibold text-navy">{bookingPreview.currentQualification}</dd>
          </div>
          <div>
            <dt className="text-slate">Preferred Course &amp; State</dt>
            <dd className="font-semibold text-navy">
              {bookingPreview.preferredCourse} • {bookingPreview.preferredState}
            </dd>
          </div>
          <div>
            <dt className="text-slate">Preferred Date &amp; Time</dt>
            <dd className="font-semibold text-navy">
              {bookingPreview.preferredDate} ({bookingPreview.preferredTime})
            </dd>
          </div>
          <div>
            <dt className="text-slate">Purpose of Counselling</dt>
            <dd className="font-medium text-navy">{bookingPreview.purpose}</dd>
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
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send on WhatsApp Now
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
          <Button variant="outline" size="lg" onClick={handleReset} className="w-full sm:w-auto">
            <RotateCcw className="h-4 w-4 text-teal" aria-hidden="true" />
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border bg-surface p-5 sm:p-8 lg:p-10 shadow-card space-y-6"
    >

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="booking-studentName" className="block text-sm font-semibold text-navy">
            Student Name <span className="text-red-600">*</span>
          </label>
          <input
            id="booking-studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter student full name"
            className={inputClass('studentName')}
          />
          {errors.studentName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.studentName}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-parentName" className="block text-sm font-semibold text-navy">
            Parent Name <span className="text-slate text-xs font-normal">(Optional)</span>
          </label>
          <input
            id="booking-parentName"
            name="parentName"
            type="text"
            value={formData.parentName}
            onChange={handleChange}
            placeholder="Enter parent or guardian name"
            className={inputClass('parentName')}
          />
        </div>

        <div>
          <label htmlFor="booking-mobileNumber" className="block text-sm font-semibold text-navy">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="booking-mobileNumber"
            name="mobileNumber"
            type="tel"
            inputMode="tel"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="+91 9XXXXXXXXX"
            className={inputClass('mobileNumber')}
          />
          {errors.mobileNumber && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.mobileNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-email" className="block text-sm font-semibold text-navy">
            Email Address <span className="text-slate text-xs font-normal">(Optional)</span>
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@example.com"
            className={inputClass('email')}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-currentQualification" className="block text-sm font-semibold text-navy">
            Current Qualification <span className="text-red-600">*</span>
          </label>
          <select
            id="booking-currentQualification"
            name="currentQualification"
            value={formData.currentQualification}
            onChange={handleChange}
            className={inputClass('currentQualification')}
          >
            <option value="">Select qualification</option>
            {QUALIFICATION_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.currentQualification && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.currentQualification}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-preferredCourse" className="block text-sm font-semibold text-navy">
            Preferred Course <span className="text-red-600">*</span>
          </label>
          <select
            id="booking-preferredCourse"
            name="preferredCourse"
            value={formData.preferredCourse}
            onChange={handleChange}
            className={inputClass('preferredCourse')}
          >
            <option value="">Select preferred course</option>
            {BOOKING_COURSE_OPTIONS.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
          {errors.preferredCourse && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.preferredCourse}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-preferredState" className="block text-sm font-semibold text-navy">
            Preferred State <span className="text-red-600">*</span>
          </label>
          <select
            id="booking-preferredState"
            name="preferredState"
            value={formData.preferredState}
            onChange={handleChange}
            className={inputClass('preferredState')}
          >
            <option value="">Select preferred state</option>
            {STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
            <option value="Open to Any">Open to Any</option>
          </select>
          {errors.preferredState && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.preferredState}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-preferredDate" className="block text-sm font-semibold text-navy">
            Preferred Counselling Date <span className="text-red-600">*</span>
          </label>
          <input
            id="booking-preferredDate"
            name="preferredDate"
            type="date"
            value={formData.preferredDate}
            onChange={handleChange}
            className={inputClass('preferredDate')}
          />
          {errors.preferredDate && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.preferredDate}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-preferredTime" className="block text-sm font-semibold text-navy">
            Preferred Time <span className="text-red-600">*</span>
          </label>
          <select
            id="booking-preferredTime"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleChange}
            className={inputClass('preferredTime')}
          >
            <option value="">Select preferred time window</option>
            {TIME_PREFERENCES.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.preferredTime}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="booking-purpose" className="block text-sm font-semibold text-navy">
          Purpose of Counselling <span className="text-red-600">*</span>
        </label>
        <textarea
          id="booking-purpose"
          name="purpose"
          rows={3}
          value={formData.purpose}
          onChange={handleChange}
          placeholder="Example: Understand TNEA engineering cutoff options, compare nursing colleges, or clarify admission documents..."
          className={inputClass('purpose')}
        />
        {errors.purpose && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.purpose}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer py-1">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="mt-0.5 h-5 w-5 rounded border-border accent-teal focus:ring-teal shrink-0"
          />
          <span className="text-xs sm:text-sm text-slate leading-relaxed">
            I confirm that the details entered above are accurate and agree to be contacted by Adzura Educational Service regarding admission guidance.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.consent}</p>
        )}
      </div>

      {submitError && (
        <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
          {submitError}
        </p>
      )}

      <p className="flex items-center gap-2 text-xs text-slate">
        <MessageCircle className="h-3.5 w-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
        <span>
          Submitting saves your booking and automatically prepares a WhatsApp notification for our counsellor.
        </span>
      </p>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full sm:w-auto">
          <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
          {submitting ? 'Submitting Request...' : 'Request Counselling Session'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="lg"
          onClick={handleReset}
          className="w-full sm:w-auto"
        >
          <RotateCcw className="h-4 w-4 text-teal" aria-hidden="true" />
          Reset Form
        </Button>
      </div>
    </form>
  );
}
