import { ArrowRight, Calculator, Phone, Sparkles } from 'lucide-react';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { MEDIA_ASSETS } from '../../config/media';
import { useCompanyInfo } from '../../hooks/useCompanyInfo';
import { Button } from '../common/Button';
import { DarkHeroShell } from '../common/DarkHeroShell';

export function HeroSection() {
  const companyInfo = useCompanyInfo();
  const tamilParts = String(companyInfo.taglineTamil || '').split('—');
  const tamilLead = tamilParts[0]?.trim() || companyInfo.taglineTamil;
  const tamilAccent = tamilParts.slice(1).join('—').trim();

  const leftContent = (
    <>
      <div className="inline-flex items-center gap-2">
        <span className="h-[2px] w-6 rounded-full bg-[#F5B942]" aria-hidden="true" />
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
          UG &amp; PG ADMISSION GUIDANCE
        </p>
      </div>

      <h1 className="mt-4 font-heading text-[28px] sm:text-[38px] lg:text-[40px] xl:text-[44px] font-extrabold leading-[1.14] tracking-tight text-white">
        You&apos;re in the Right Place.
        <span className="block mt-1.5 text-[#F5B942]">
          Adzura Guides Your Growth.
        </span>
      </h1>

      <p className="mt-4 text-base sm:text-lg text-[#E2E8EE] leading-relaxed max-w-xl">
        Personalised admission guidance across Engineering (TNEA), MBA, Law, Agriculture, Arts &amp; Science, and Paramedical programmes.
      </p>

      {/* Supported Streams Quick Strip */}
      <div className="mt-4 flex flex-wrap gap-2" aria-label="Supported Admission Streams">
        {[
          'Engineering',
          'MBA & Management',
          'Law',
          'Agriculture',
          'Arts & Science',
          'Paramedical',
        ].map((streamTag) => (
          <span
            key={streamTag}
            className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] sm:text-xs font-semibold text-white/95 backdrop-blur-xs"
          >
            {streamTag}
          </span>
        ))}
      </div>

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
          href={companyInfo.contacts.primaryPhoneHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/95 hover:text-[#F5B942] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-[#F5B942] rounded-md"
        >
          <Phone className="h-4 w-4 text-[#F5B942]" aria-hidden="true" />
          <span>Call {companyInfo.contacts.primaryPhone}</span>
        </a>
      </div>
    </>
  );

  const rightCard = (
    <div className="rounded-3xl bg-white p-5 sm:p-7 shadow-2xl border border-white/30 text-[#0F1F3D] space-y-5">
      {/* Official Brand Crest */}
      <div className="flex flex-col items-center text-center pb-4 border-b border-[#E2E8F0]">
        <img
          src={adzuraLogo}
          alt={`${companyInfo.name} Official Crest`}
          className="h-24 sm:h-28 w-auto object-contain animate-float-subtle"
        />
        <p className="mt-2 font-heading text-base font-extrabold text-[#0F1F3D]">
          {companyInfo.name}
        </p>
        <span className="mt-2 inline-flex items-center rounded-full bg-[#E8F4F3] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#087F8C]">
          Higher Education Consultancy
        </span>
      </div>

      {/* Tamil Slogan Highlight Box */}
      <div className="rounded-2xl border border-[#F3DFB1] bg-[#FEF9EE] px-4 py-4 text-center space-y-1.5">
        <div className="inline-flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A6700]">
          <Sparkles className="h-3.5 w-3.5 text-[#D9A441]" aria-hidden="true" />
          <span>Our Promise</span>
        </div>
        <p className="font-tamil text-[15px] sm:text-[17px] font-bold text-[#0F1F3D] leading-relaxed">
          {tamilLead}
        </p>
        {tamilAccent && (
          <p className="font-tamil text-[14px] sm:text-[15.5px] font-bold text-[#087F8C] leading-relaxed">
            {tamilAccent}
          </p>
        )}
      </div>

      {/* Counsellor Strip & Cutoff Tool Link */}
      <div className="rounded-2xl bg-[#0F1F3D] px-4 py-3.5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5B942]">
            Lead Counsellor
          </p>
          <p className="font-heading text-sm font-bold text-white truncate">
            {companyInfo.counsellor.displayName}
          </p>
        </div>

        <Button
          to="/cutoff-calculator"
          variant="primary"
          size="sm"
          className="w-full sm:w-auto !rounded-xl !px-4 !py-2 !text-xs shrink-0"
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
      desktopMinHeight="lg:min-h-[640px]"
    />
  );
}
