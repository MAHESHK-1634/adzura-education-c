import { ArrowRight, Mail, Phone, UserCheck } from 'lucide-react';
import { Button } from './Button';
import { Reveal } from './Reveal';
import { COMPANY_INFO } from '../../data/company';

export function CTASection({
  eyebrow = 'Personalised Guidance',
  title = "Let's Find the Right Path for Your Future.",
  description = 'Speak directly with Vijay, M.Sc., B.Ed. at Adzura Educational Service to clarify course choices, college comparisons, and admission steps.',
  primaryLabel = 'Book Counselling',
  primaryTo = '/book-counselling',
  secondaryLabel = 'Contact Adzura',
  secondaryTo = '/contact',
  bgClass = 'bg-surface',
}) {
  return (
    <section className={`py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 ${bgClass} border-t border-border`}>
      <Reveal>
        <div className="mx-auto max-w-[1200px] relative overflow-hidden rounded-3xl bg-navy px-5 py-8 sm:px-12 sm:py-14 lg:px-14 lg:py-16 shadow-card-hover">
        {/* Subtle accent glow */}
        <div
          className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-teal/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-gold" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                {eyebrow}
              </span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-surface leading-tight">
              {title}
            </h2>
            <p className="mt-3.5 text-sm sm:text-base lg:text-lg text-footer-text leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
            <Button to={primaryTo} variant="primary" size="lg" className="w-full">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              to={secondaryTo}
              variant="outline"
              size="lg"
              className="w-full !border-surface/30 !bg-surface/10 !text-surface hover:!bg-surface/20 hover:!border-gold hover:!text-surface"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              {secondaryLabel}
            </Button>
          </div>
        </div>

        {/* Icon-Badged Quick Contact Strip */}
        <div className="relative z-10 mt-8 pt-6 border-t border-surface/15 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-footer-text tabular-nums">
          <span className="inline-flex max-w-full items-center gap-2 rounded-xl bg-surface/8 border border-surface/12 px-3 py-2">
            <UserCheck className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              Counsellor: <strong className="text-surface">{COMPANY_INFO.counsellor.displayName}</strong>
            </span>
          </span>

          <a
            href={COMPANY_INFO.contacts.primaryPhoneHref}
            className="inline-flex max-w-full items-center gap-2 rounded-xl bg-surface/8 border border-surface/12 px-3 py-2 text-surface/90 hover:border-gold/50 hover:text-gold transition-colors"
          >
            <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.contacts.primaryPhone}</span>
          </a>

          <a
            href={COMPANY_INFO.contacts.secondaryPhoneHref}
            className="inline-flex max-w-full items-center gap-2 rounded-xl bg-surface/8 border border-surface/12 px-3 py-2 text-surface/90 hover:border-gold/50 hover:text-gold transition-colors"
          >
            <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.contacts.secondaryPhone}</span>
          </a>

          <a
            href={COMPANY_INFO.contacts.emailHref}
            className="inline-flex max-w-full min-w-0 items-center gap-2 rounded-xl bg-surface/8 border border-surface/12 px-3 py-2 text-surface/90 hover:border-gold/50 hover:text-gold transition-colors break-all sm:break-normal"
          >
            <Mail className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
            <span className="min-w-0">{COMPANY_INFO.contacts.email}</span>
          </a>
        </div>
        </div>
      </Reveal>
    </section>
  );
}
