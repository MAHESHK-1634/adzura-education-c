import {
  ArrowRight,
  GraduationCap,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { useCompanyInfo } from '../../hooks/useCompanyInfo';
import { MEDIA_ASSETS, resolveMediaUrl } from '../../config/media';
import { Button } from '../common/Button';
import { GmailIcon } from '../common/GmailIcon';
import { FacebookIcon, InstagramIcon } from '../common/SocialIcons';

export function CounsellorProfile() {
  const companyInfo = useCompanyInfo();
  const portraitUrl = resolveMediaUrl(MEDIA_ASSETS.counsellorPortrait);
  const instagramUrl =
    companyInfo.socials?.instagramUrl ||
    'https://www.instagram.com/adzura_educational_service/';
  const facebookUrl =
    companyInfo.socials?.facebookUrl ||
    'https://www.facebook.com/p/Adzura-Educational-service-61585235592854/';

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Monogram / Portrait Panel */}
        <div className="lg:col-span-4 bg-gradient-to-br from-[#0F1F3D] via-[#152D55] to-[#0A5E6A] p-6 sm:p-10 text-center flex flex-col items-center justify-center relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-teal/25 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-[#F5B942]/15 blur-2xl"
            aria-hidden="true"
          />
          {portraitUrl ? (
            <img
              src={portraitUrl}
              alt={MEDIA_ASSETS.counsellorPortrait.alt}
              className="relative z-10 h-44 w-44 sm:h-56 sm:w-56 rounded-2xl object-cover border-2 border-[#F5B942]/60 shadow-lg"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 border-2 border-[#F5B942]/75 text-[#F5B942] shadow-md">
                <UserRound className="h-11 w-11" aria-hidden="true" />
              </div>
              <p className="mt-5 font-heading text-2xl font-extrabold text-white">
                {companyInfo.counsellor.name}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
                {companyInfo.counsellor.qualification}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1 text-[11px] font-semibold text-white border border-white/20">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F5B942]" aria-hidden="true" />
                Educational Counsellor
              </span>
            </div>
          )}
        </div>

        {/* Right Editorial Bio & Coloured Contact Cards */}
        <div className="lg:col-span-8 bg-gradient-to-br from-white via-[#FAFCFD] to-[#F3F8F9] p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5 sm:space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal border border-teal/15">
              <GraduationCap className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Dedicated Academic Guidance
            </div>

            <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-navy">
              {companyInfo.counsellor.displayName}
            </h3>
            <p className="mt-1 text-sm font-semibold text-teal">
              {companyInfo.counsellor.role} — {companyInfo.name}
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate leading-relaxed">
              Vijay guides students and parents through course comparisons across Engineering (TNEA), MBA, Law, Agriculture, Arts &amp; Science, and Paramedical streams — covering cutoff interpretation, college shortlisting, and document preparation with unhurried one-on-one counselling.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 tabular-nums">
            <a
              href={companyInfo.contacts.primaryPhoneHref}
              className="group flex items-center gap-3 rounded-2xl border border-[#CBE5E7] bg-[#EFF8F8] px-4 py-3 text-sm font-semibold text-navy hover:border-teal hover:bg-teal-soft transition-colors"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="group-hover:text-teal transition-colors">
                {companyInfo.contacts.primaryPhone}
              </span>
            </a>

            <a
              href={companyInfo.contacts.secondaryPhoneHref}
              className="group flex items-center gap-3 rounded-2xl border border-[#CBE5E7] bg-[#EFF8F8] px-4 py-3 text-sm font-semibold text-navy hover:border-teal hover:bg-teal-soft transition-colors"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="group-hover:text-teal transition-colors">
                {companyInfo.contacts.secondaryPhone}
              </span>
            </a>

            <a
              href={companyInfo.contacts.emailHref}
              className="group sm:col-span-2 flex min-w-0 items-center gap-3 rounded-2xl border border-[#F3DFB1] bg-[#FEF9EC] px-4 py-3 text-xs sm:text-sm font-semibold text-navy hover:border-[#D9A441] transition-colors break-all sm:break-normal"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E5D3A6] shadow-xs">
                <GmailIcon className="h-5 w-5" />
              </span>
              <span className="min-w-0 group-hover:text-teal transition-colors">
                {companyInfo.contacts.email}
              </span>
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-[#F5D0FE] bg-[#FDF4FF] px-4 py-3 text-sm font-semibold text-navy hover:border-[#C084FC] transition-colors"
            >
              <InstagramIcon className="h-6 w-6 shrink-0" />
              <span className="group-hover:text-teal transition-colors">
                Follow on Instagram
              </span>
            </a>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm font-semibold text-navy hover:border-[#60A5FA] transition-colors"
            >
              <FacebookIcon className="h-6 w-6 shrink-0" />
              <span className="group-hover:text-teal transition-colors">
                Follow on Facebook
              </span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Button
              to="/book-counselling"
              size="md"
              className="!bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f] font-bold"
            >
              Book Counselling Session
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="outline" size="md">
              Contact Directly
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
