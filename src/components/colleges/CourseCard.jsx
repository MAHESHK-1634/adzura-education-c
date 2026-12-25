import { ArrowRight, Clock, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CourseCard({ course }) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-6 shadow-card hover:shadow-card-hover hover:border-teal/35 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal">
            <GraduationCap className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            {course.stream}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate">
            <Clock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            {course.duration}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-lg font-bold text-navy">
          {course.name}
        </h3>
        <p className="mt-2 text-sm text-slate leading-relaxed">{course.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.degrees.map((degree) => (
            <span
              key={degree}
              className="rounded-md bg-soft px-2.5 py-1 text-xs font-semibold text-navy border border-border"
            >
              {degree}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-border flex items-center justify-between gap-2 text-xs">
        <span className="text-slate truncate">{course.keySubjects}</span>
        <Link
          to={`/colleges?stream=${encodeURIComponent(course.stream)}`}
          className="inline-flex items-center gap-1 font-semibold text-teal hover:text-navy shrink-0 transition-colors"
        >
          Explore
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
