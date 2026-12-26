import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, ArrowUpRight, CheckCircle2, MapPin, X } from 'lucide-react';
import { resolveMediaUrl } from '../../config/media';
import { STREAM_TO_BOOKING_COURSE } from '../../data/courses';
import { Button } from '../common/Button';

export function CollegeModal({ college, onClose }) {
  useEffect(() => {
    if (!college) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [college, onClose]);

  if (!college || typeof document === 'undefined') return null;

  const imageUrl = resolveMediaUrl(college.image);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="college-modal-title"
    >
      <div
        className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-pop relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-surface shadow-2xl">
        <div className="relative min-h-[210px] sm:min-h-[250px] overflow-hidden bg-navy/10 flex flex-col justify-between p-4 sm:p-6">
          <img
            src={imageUrl}
            alt={college.image?.alt || college.name}
            className="absolute inset-0 h-full w-full object-cover"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-navy/25" />

          <div className="relative z-10 flex items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close college details"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-navy shadow-md hover:bg-teal hover:text-surface transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative z-10 text-surface pt-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-full bg-teal px-3 py-0.5 text-xs font-semibold text-surface">
                {college.stream}
              </span>
              {college.shortCode && (
                <span className="rounded-full bg-surface/95 px-3 py-0.5 text-xs font-bold text-navy tabular-nums">
                  {college.shortCode}
                </span>
              )}
            </div>
            <h3 id="college-modal-title" className="text-lg sm:text-2xl font-bold text-surface leading-snug">
              {college.name}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-footer-text">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{college.location}</span>
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
          <p className="text-sm sm:text-base text-slate leading-relaxed">
            {college.overview}
          </p>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              Available Courses
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {college.courses.map((course) => (
                <span
                  key={course}
                  className="rounded-xl bg-soft px-3 py-1.5 text-xs sm:text-sm font-medium text-navy border border-border"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              Institution Highlights
            </h4>
            <ul className="mt-3 space-y-2">
              {college.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate">
                  <CheckCircle2 className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border border-l-4 border-l-teal bg-ivory p-4 text-xs sm:text-sm text-navy">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-teal" aria-hidden="true" />
            <p>{college.admissionNotes}</p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-border">
            <Button
              to={`/colleges/${college.slug}`}
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
              onClick={onClose}
            >
              Open Full Page
              <ArrowUpRight className="h-4 w-4 text-teal" aria-hidden="true" />
            </Button>
            <Button
              to="/book-counselling"
              state={{
                preferredCollege: college.name,
                preferredDistrict: college.district,
                preferredCourse: STREAM_TO_BOOKING_COURSE[college.stream] || 'Other',
                preferredState: college.state,
                purpose: `Admission guidance regarding ${college.name} (${college.district}, ${college.state})`,
              }}
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
              onClick={onClose}
            >
              Enquire With Counsellor
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
