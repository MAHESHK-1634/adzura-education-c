import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BOOKING_COURSE_OPTIONS,
  STATES,
  STREAM_TO_BOOKING_COURSE,
} from '../../data/courses';
import { useColleges } from '../../hooks/useColleges';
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
  nativeCity: '',
  mobileNumber: '',
  email: '',
  currentQualification: '',
  preferredCollege: '',
  preferredDistrict: '',
  preferredCourse: '',
  preferredState: '',
  preferredDate: '',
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

export function BookingForm({
  initialCollege = '',
  initialDistrict = '',
  initialCourse = '',
  initialState = '',
  initialPurpose = '',
}) {
  const companyInfo = useCompanyInfo();
  const { colleges } = useColleges();
  const collegeBoxRef = useRef(null);

  const [formData, setFormData] = useState({
    ...INITIAL_BOOKING,
    preferredCollege: initialCollege,
    preferredDistrict: initialDistrict,
    preferredCourse: initialCourse,
    preferredState: initialState,
    purpose: initialPurpose,
  });
  const [collegeDropdownOpen, setCollegeDropdownOpen] = useState(false);
  const [autoFilledCollegeName, setAutoFilledCollegeName] = useState(initialCollege);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [bookingPreview, setBookingPreview] = useState(null);
  const [whatsAppNotice, setWhatsAppNotice] = useState(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (collegeBoxRef.current && !collegeBoxRef.current.contains(event.target)) {
        setCollegeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const matchingColleges = useMemo(() => {
    const term = formData.preferredCollege.trim().toLowerCase();
    if (!term) return colleges.slice(0, 8);
    return colleges
      .filter(
        (college) =>
          college.name.toLowerCase().includes(term) ||
          college.district?.toLowerCase().includes(term) ||
          college.stream?.toLowerCase().includes(term)
      )
      .slice(0, 10);
  }, [colleges, formData.preferredCollege]);

  const applySelectedCollege = (college) => {
    const mappedCourse = STREAM_TO_BOOKING_COURSE[college.stream] || 'Other';
    setFormData((prev) => ({
      ...prev,
      preferredCollege: college.name,
      preferredDistrict: college.district || prev.preferredDistrict,
      preferredState: college.state || prev.preferredState,
      preferredCourse: mappedCourse,
      purpose: prev.purpose.trim()
        ? prev.purpose
        : `Admission enquiry for ${college.name} (${college.district || college.state})`,
    }));
    setAutoFilledCollegeName(college.name);
    setCollegeDropdownOpen(false);
    setErrors((prev) => ({
      ...prev,
      preferredCourse: '',
      preferredState: '',
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (name === 'preferredCollege') {
      const exactMatch = colleges.find(
        (c) => c.name.toLowerCase() === value.trim().toLowerCase()
      );
      if (exactMatch) {
        applySelectedCollege(exactMatch);
        return;
      }
      setAutoFilledCollegeName('');
      setCollegeDropdownOpen(true);
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleClearCollege = () => {
    setFormData((prev) => ({
      ...prev,
      preferredCollege: '',
      preferredDistrict: '',
    }));
    setAutoFilledCollegeName('');
    setCollegeDropdownOpen(false);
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
    setAutoFilledCollegeName('');
    setCollegeDropdownOpen(false);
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
          <div>
            <dt className="text-slate">Native City</dt>
            <dd className="font-semibold text-navy">{bookingPreview.nativeCity}</dd>
          </div>
          <div>
            <dt className="text-slate">Mobile Number</dt>
            <dd className="font-semibold text-navy tabular-nums">
              {bookingPreview.mobileNumber}
            </dd>
          </div>
          <div>
            <dt className="text-slate">Email Address</dt>
            <dd className="font-semibold text-navy break-all">{bookingPreview.email}</dd>
          </div>
          <div>
            <dt className="text-slate">Current Qualification</dt>
            <dd className="font-semibold text-navy">{bookingPreview.currentQualification}</dd>
          </div>
          <div>
            <dt className="text-slate">Preferred Counselling Date</dt>
            <dd className="font-semibold text-navy tabular-nums">
              {bookingPreview.preferredDate}
            </dd>
          </div>
          {bookingPreview.preferredCollege && (
            <div className="sm:col-span-2">
              <dt className="text-slate">Preferred College</dt>
              <dd className="font-semibold text-navy">{bookingPreview.preferredCollege}</dd>
            </div>
          )}
          <div>
            <dt className="text-slate">Preferred Course &amp; State</dt>
            <dd className="font-semibold text-navy">
              {bookingPreview.preferredCourse} • {bookingPreview.preferredState}
            </dd>
          </div>
          {bookingPreview.preferredDistrict && (
            <div>
              <dt className="text-slate">College District</dt>
              <dd className="font-semibold text-navy">{bookingPreview.preferredDistrict}</dd>
            </div>
          )}
          <div className="sm:col-span-2">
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
          <label htmlFor="booking-nativeCity" className="block text-sm font-semibold text-navy">
            Native City <span className="text-red-600">*</span>
          </label>
          <input
            id="booking-nativeCity"
            name="nativeCity"
            type="text"
            value={formData.nativeCity}
            onChange={handleChange}
            placeholder="Enter your native city or town"
            className={inputClass('nativeCity')}
          />
          {errors.nativeCity && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.nativeCity}</p>
          )}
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
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            required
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
          <label
            htmlFor="booking-currentQualification"
            className="block text-sm font-semibold text-navy"
          >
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
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.currentQualification}
            </p>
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

        {/* Preferred College Text Field with Auto-Fill Suggestions */}
        <div ref={collegeBoxRef} className="sm:col-span-2 relative">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="booking-preferredCollege"
              className="block text-sm font-semibold text-navy"
            >
              Preferred College{' '}
              <span className="text-slate text-xs font-normal">
                (Search to auto-fill district &amp; stream, or type any college)
              </span>
            </label>
            {autoFilledCollegeName && (
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-2.5 py-0.5 text-[11px] font-bold text-teal">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Auto-filled details
              </span>
            )}
          </div>

          <div className="relative mt-1.5">
            <Building2
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-teal"
              aria-hidden="true"
            />
            <input
              id="booking-preferredCollege"
              name="preferredCollege"
              type="text"
              autoComplete="off"
              value={formData.preferredCollege}
              onFocus={() => {
                if (colleges.length > 0) setCollegeDropdownOpen(true);
              }}
              onChange={handleChange}
              placeholder="Type or select a college name..."
              className="w-full min-h-[46px] rounded-xl border border-border bg-surface pl-10 pr-10 py-2.5 text-sm sm:text-base text-navy placeholder:text-slate-light focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            />
            {formData.preferredCollege && (
              <button
                type="button"
                onClick={handleClearCollege}
                aria-label="Clear preferred college"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate hover:bg-soft hover:text-navy cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {collegeDropdownOpen && matchingColleges.length > 0 && (
            <ul
              role="listbox"
              aria-label="Matching colleges"
              className="absolute z-30 mt-1.5 max-h-60 w-full overflow-y-auto rounded-2xl border border-border bg-surface p-1.5 shadow-xl"
            >
              {matchingColleges.map((college) => (
                <li key={college.id || college.slug}>
                  <button
                    type="button"
                    onClick={() => applySelectedCollege(college)}
                    className="w-full rounded-xl px-3.5 py-2.5 text-left hover:bg-teal-soft transition-colors cursor-pointer"
                  >
                    <p className="text-sm font-bold text-navy line-clamp-1">{college.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate">
                      <MapPin className="h-3 w-3 text-teal shrink-0" aria-hidden="true" />
                      <span>
                        {college.district}, {college.state}
                      </span>
                      <span className="text-border">•</span>
                      <span className="font-semibold text-teal">{college.stream}</span>
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Auto-Filled / Editable College Details Below */}
        <div>
          <label
            htmlFor="booking-preferredDistrict"
            className="block text-sm font-semibold text-navy"
          >
            College District
          </label>
          <input
            id="booking-preferredDistrict"
            name="preferredDistrict"
            type="text"
            value={formData.preferredDistrict}
            onChange={handleChange}
            placeholder="Auto-filled or enter district"
            className={inputClass('preferredDistrict')}
          />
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

        <div className="sm:col-span-2">
          <label
            htmlFor="booking-preferredCourse"
            className="block text-sm font-semibold text-navy"
          >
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
          placeholder="Example: Understand cutoff options, compare colleges, or clarify admission documents..."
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
