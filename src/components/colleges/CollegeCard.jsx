import { ArrowUpRight, BookOpen, Eye, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { resolveMediaUrl } from '../../config/media';
import { Button } from '../common/Button';

const STREAM_TO_BOOKING_COURSE = {
  Engineering: 'Engineering',
  'Medical and Nursing': 'Medical',
  'Arts and Science': 'Arts and Science',
  'MBA and Management': 'Management',
  Polytechnic: 'Polytechnic',
  Law: 'Law',
};

export function CollegeCard({ college, onQuickView, layout = 'grid' }) {
  const imageUrl = resolveMediaUrl(college.image);
  const bookingCourse = STREAM_TO_BOOKING_COURSE[college.stream] || 'Other';
  const isList = layout === 'list';

  return (
    <article
      className={`group flex overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-teal/35 ${
        isList ? 'flex-col md:flex-row' : 'flex-col hover:-translate-y-0.5'
      }`}
    >
      {/* Image Header */}
      <div
        className={`relative overflow-hidden bg-navy/10 shrink-0 ${
          isList ? 'aspect-[16/9] md:aspect-auto md:w-64 lg:w-72' : 'aspect-[16/9]'
        }`}
      >
        <img
          src={imageUrl}
          alt={college.image?.alt || college.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 to-transparent" />

        <div className="absolute top-3 left-3">
          <span className="rounded-full bg-teal px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
            {college.stream}
          </span>
        </div>

        <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center gap-1.5 text-xs font-medium text-white">
          <MapPin className="h-3.5 w-3.5 text-[#F5B942] shrink-0" aria-hidden="true" />
          <span className="truncate">{college.location}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate truncate">
            {college.institutionType}
          </p>
          {college.sampleCutoffRange && (
            <span className="shrink-0 rounded-md bg-soft px-2 py-0.5 text-[11px] font-bold text-navy border border-border tabular-nums">
              Cutoff: {college.sampleCutoffRange.min}–{college.sampleCutoffRange.max}
            </span>
          )}
        </div>

        <h3 className="mt-1.5 font-heading text-lg font-bold text-navy leading-snug group-hover:text-teal transition-colors line-clamp-2">
          <Link to={`/colleges/${college.slug}`} className="hover:underline">
            {college.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-slate leading-relaxed line-clamp-2">
          {college.overview}
        </p>

        {/* Courses */}
        <div className="mt-3.5 pt-3.5 border-t border-border">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy">
            <BookOpen className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            Courses Offered
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {college.courses.slice(0, isList ? 4 : 2).map((course) => (
              <span
                key={course}
                className="rounded-lg bg-soft px-2.5 py-1 text-xs font-medium text-navy border border-border"
              >
                {course}
              </span>
            ))}
            {college.courses.length > (isList ? 4 : 2) && (
              <span className="rounded-lg bg-teal-soft px-2.5 py-1 text-xs font-semibold text-teal">
                +{college.courses.length - (isList ? 4 : 2)} more
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {onQuickView ? (
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => onQuickView(college)}
            >
              <Eye className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              View Details
            </Button>
          ) : (
            <Button
              to={`/colleges/${college.slug}`}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              View Details
              <ArrowUpRight className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            </Button>
          )}
          <Button
            to="/book-counselling"
            state={{
              preferredCourse: bookingCourse,
              preferredState: college.state,
              purpose: `Enquiry regarding ${college.stream} options similar to ${college.name}`,
            }}
            variant="primary"
            size="sm"
            className="flex-1"
          >
            Enquire
          </Button>
        </div>
      </div>
    </article>
  );
}
