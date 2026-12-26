import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  ClipboardCheck,
  Compass,
  FileCheck2,
  GraduationCap,
  MapPinned,
  Scale,
  Sprout,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ICON_MAP = {
  Calculator,
  Briefcase,
  BookOpen,
  GraduationCap,
  Compass,
  Building2,
  ClipboardCheck,
  Award,
  MapPinned,
  Sprout,
  Scale,
  Wallet,
  FileCheck2,
};

const CARD_THEMES = {
  teal: {
    card: 'bg-[#EFF8F8] border-[#CBE5E7] hover:border-teal/60',
    icon: 'bg-teal text-white shadow-xs',
    badge: 'bg-white/90 text-teal border border-[#CBE5E7]',
    link: 'text-teal hover:text-navy',
  },
  gold: {
    card: 'bg-[#FEF9EC] border-[#F3DFB1] hover:border-[#D9A441]',
    icon: 'bg-[#F5B942] text-[#0F1F3D] shadow-xs',
    badge: 'bg-white/90 text-navy border border-[#F3DFB1]',
    link: 'text-navy hover:text-teal',
  },
  navy: {
    card: 'bg-surface border-border border-t-4 border-t-navy hover:border-teal/50',
    icon: 'bg-navy text-white shadow-xs',
    badge: 'bg-soft text-navy border border-border',
    link: 'text-teal hover:text-navy',
  },
};

export function ServiceCard({ service, variant = 'default', index = 0, className = '' }) {
  const IconComponent = ICON_MAP[service.icon] || Compass;
  const stepNumber = String(index + 1).padStart(2, '0');
  const theme = CARD_THEMES[service.accent] || CARD_THEMES.teal;

  if (variant === 'navy-feature') {
    return (
      <article
        className={`group rounded-3xl bg-gradient-to-br from-[#0F1F3D] via-[#142950] to-[#0F1F3D] p-6 sm:p-8 text-surface shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between ${className}`}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5B942] text-[#0F1F3D] shadow-xs transition-transform duration-300 group-hover:scale-105">
              <IconComponent className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 font-heading text-[11px] font-bold tracking-widest text-[#F5B942] tabular-nums">
              {stepNumber} • FEATURED
            </span>
          </div>

          <h3 className="mt-6 font-heading text-xl sm:text-2xl font-bold text-surface">
            {service.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-footer-text leading-relaxed max-w-lg">
            {service.description}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-surface/15 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-lg bg-surface/10 border border-surface/10 px-3 py-1.5 text-xs font-semibold text-surface">
            {service.badgeText || 'Engineering • MBA • Law • Agri • Arts & Science'}
          </span>
          <Link
            to={service.to || '/cutoff-calculator'}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F5B942] hover:text-white transition-colors"
          >
            {service.ctaLabel || 'Open Calculator'}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group rounded-2xl border p-5 sm:p-6 shadow-card hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between ${theme.card} ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${theme.icon}`}
          >
            <IconComponent className="h-5 w-5" aria-hidden="true" />
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 font-heading text-xs font-bold tabular-nums ${theme.badge}`}
          >
            {stepNumber}
          </span>
        </div>

        <h3 className="mt-5 font-heading text-lg font-bold text-navy group-hover:text-teal transition-colors">
          {service.title}
        </h3>
        <p className="mt-2 text-sm text-slate leading-relaxed">
          {service.description}
        </p>
      </div>

      {service.to && service.ctaLabel && (
        <div className="mt-5 pt-4 border-t border-navy/10">
          <Link
            to={service.to}
            className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors ${theme.link}`}
          >
            <span>{service.ctaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </article>
  );
}
