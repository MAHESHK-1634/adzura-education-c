import { ArrowRight, Calculator, Compass, GraduationCap, Phone, Users } from 'lucide-react';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { MEDIA_ASSETS } from '../../config/media';
import { COMPANY_INFO } from '../../data/company';
import { Button } from '../common/Button';
import { DarkHeroShell } from '../common/DarkHeroShell';

const HERO_BRAND_PILLARS = [
  {
    icon: Compass,
    title: 'Course & College Shortlisting',
    description: 'Compare streams, campus fit & fee transparency',
  },
  {
    icon: GraduationCap,
    title: 'Cutoff & Admission Clarity',
    description: 'Guidance across Engineering, Paramedical & Arts',
  },
  {
    icon: Users,
    title: 'Parent & Student Counselling',
    description: 'Dedicated one-on-one higher education support',
  },
];

export function HeroSection() {
  const leftContent = (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
        CLASS 12 ADMISSION GUIDANCE
      </p>

      <h1 className="mt-4 font-heading text-[32px] sm:text-[44px] lg:text-[60px] font-extrabold leading-[1.1] tracking-tight text-white">
        Find Your Direction.{' '}
        <span className="text-[#F5B942]">Choose Your Future.</span>
      </h1>

      <p className="mt-5 text-base sm:text-lg text-[#E2E8EE] leading-relaxed max-w-xl">
        Personalised guidance to help students and parents choose the right course and college.
      </p>

      {/* Primary & Secondary CTAs */}
      <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
        <Button
          to="/book-counselling"
          size="lg"
          className="w-full sm:w-auto !bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f] focus-visible:outline-2 focus-visible:outline-white"
        >
          Book Counselling
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>

        <Button
          to="/colleges"
          variant="outline"
          size="lg"
          className="w-full sm:w-auto !border-white/80 !bg-transparent !text-white hover:!bg-white hover:!text-[#0F1F3D] hover:!border-white focus-visible:outline-2 focus-visible:outline-[#F5B942]"
        >
          Explore Colleges
        </Button>
      </div>

      {/* Direct Phone Link */}
      <div className="mt-6">
        <a
          href={COMPANY_INFO.contacts.primaryPhoneHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/95 hover:text-[#F5B942] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-[#F5B942] rounded-md"
        >
          <Phone className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
          <span>Call {COMPANY_INFO.contacts.primaryPhone}</span>
        </a>
      </div>
    </>
  );

  const rightCard = (
    <div className="rounded-3xl bg-white p-4 sm:p-6 shadow-2xl border border-white/30 text-[#0F1F3D]">
      {/* Official Brand Crest */}
      <div className="flex flex-col items-center text-center pb-3.5 sm:pb-4 border-b border-[#E2E8F0]">
        <img
          src={adzuraLogo}
          alt={`${COMPANY_INFO.name} Official Crest`}
          className="h-24 sm:h-32 w-auto object-contain animate-float-subtle"
        />
        <span className="mt-2 inline-flex items-center rounded-full bg-[#E8F4F3] px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F8C]">
          Higher Education Consultancy
        </span>
      </div>

      {/* Qualitative Guidance Pillars */}
      <ul className="mt-4 space-y-2.5">
        {HERO_BRAND_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <li
              key={pillar.title}
              className="flex items-start gap-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5"
            >
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F1F3D] text-[#F5B942]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-xs sm:text-sm font-bold text-[#0F1F3D] leading-snug">
                  {pillar.title}
                </p>
                <p className="text-xs text-[#475569] leading-snug mt-0.5">
                  {pillar.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Counsellor Strip & Cutoff Tool Link */}
      <div className="mt-4 rounded-2xl bg-[#0F1F3D] px-4 py-3.5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5B942]">
            Lead Counsellor
          </p>
          <p className="font-heading text-sm font-bold text-white truncate">
            {COMPANY_INFO.counsellor.displayName}
          </p>
        </div>

        <Button
          to="/cutoff-calculator"
          variant="primary"
          size="sm"
          className="w-full sm:w-auto !rounded-xl !px-3.5 !py-2 !text-xs shrink-0"
        >
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          Cutoff Calculator
        </Button>
      </div>
    </div>
  );

  return (
    <DarkHeroShell
      imageAsset={MEDIA_ASSETS.heroCampus}
      leftContent={leftContent}
      rightCard={rightCard}
      desktopMinHeight="lg:min-h-[680px]"
    />
  );
}
