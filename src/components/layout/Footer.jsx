import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CalendarCheck2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileCheck2,
  GraduationCap,
  MapPinned,
  Phone,
  PhoneCall,
  Scale,
  Sprout,
  User,
  Wallet,
} from 'lucide-react';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { NAV_LINKS } from '../../data/company';
import { SERVICES } from '../../data/services';
import { useCompanyInfo } from '../../hooks/useCompanyInfo';
import { GmailIcon } from '../common/GmailIcon';
import { FacebookIcon, InstagramIcon } from '../common/SocialIcons';

const SERVICE_ICONS = {
  Calculator,
  Briefcase,
  BookOpen,
  Compass,
  Building2,
  ClipboardCheck,
  Award,
  MapPinned,
  Sprout,
  Scale,
  Wallet,
  FileCheck2,
  GraduationCap,
};

export function Footer() {
  const companyInfo = useCompanyInfo();
  const currentYear = new Date().getFullYear();
  const instagramUrl =
    companyInfo.socials?.instagramUrl ||
    'https://www.instagram.com/adzura_educational_service/';
  const facebookUrl =
    companyInfo.socials?.facebookUrl ||
    'https://www.facebook.com/p/Adzura-Educational-service-61585235592854/';

  return (
    <footer className="bg-navy text-footer-text border-t border-navy-light">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Brand & Introduction */}
          <div className="lg:col-span-3 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs ring-1 ring-white/20 transition-transform duration-200 group-hover:scale-105">
                <img
                  src={adzuraLogo}
                  alt="Adzura Educational Service logo"
                  className="h-9 w-11 object-contain"
                />
              </span>
              <div className="leading-none">
                <span className="block font-heading text-lg font-extrabold text-surface">
                  {companyInfo.name}
                </span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                  College Admission Guidance
                </span>
              </div>
            </Link>

            <div className="space-y-1.5 border-l-2 border-gold pl-3">
              <p className="font-tamil text-xs sm:text-[13px] font-semibold text-[#FDE68A] leading-relaxed">
                {companyInfo.taglineTamil}
              </p>
              <p className="text-xs font-medium text-white/85 leading-snug">
                {companyInfo.tagline}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-footer-text">
              {companyInfo.shortIntro}
            </p>

            <ul className="space-y-2 text-xs text-surface/85">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Personalised Student &amp; Parent Support</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Transparent Course &amp; College Guidance</span>
              </li>
            </ul>

            <div className="pt-1">
              <Link
                to="/book-counselling"
                className="inline-flex items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-xs sm:text-sm font-semibold text-surface hover:bg-teal-dark transition-colors shadow-xs"
              >
                <CalendarCheck2 className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Book a Counselling Session</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Quick Navigation + Educational Services (2-col side-by-side on mobile) */}
          <div className="md:col-span-2 lg:col-span-5 grid grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-surface">
                <Compass className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Navigation</span>
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center gap-1.5 text-surface/85 hover:text-gold transition-colors"
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 text-teal-light group-hover:text-gold group-hover:translate-x-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="flex items-center gap-2 font-heading text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-surface">
                <GraduationCap className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Educational Services</span>
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                {SERVICES.map((service) => {
                  const ServiceIcon = SERVICE_ICONS[service.icon] || Compass;
                  return (
                    <li key={service.id}>
                      <Link
                        to={service.to || '/colleges'}
                        className="group inline-flex items-start sm:items-center gap-2 text-surface/85 hover:text-gold transition-colors"
                      >
                        <ServiceIcon
                          className="h-3.5 w-3.5 text-gold/80 group-hover:text-gold shrink-0 mt-0.5 sm:mt-0 transition-colors"
                          aria-hidden="true"
                        />
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Confirmed Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-surface">
              <PhoneCall className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Contact Information</span>
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3 rounded-xl bg-navy-light/55 border border-surface/10 p-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface/10 text-gold">
                  <User className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-footer-text">
                    Contact Person
                  </span>
                  <span className="font-semibold text-surface">
                    {companyInfo.counsellor.displayName}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-navy-light/55 border border-surface/10 p-3 tabular-nums">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface/10 text-gold mt-0.5">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-footer-text">
                    Phone Numbers
                  </span>
                  <a
                    href={companyInfo.contacts.primaryPhoneHref}
                    className="block font-medium text-surface/95 hover:text-gold transition-colors"
                  >
                    {companyInfo.contacts.primaryPhone}
                  </a>
                  <a
                    href={companyInfo.contacts.secondaryPhoneHref}
                    className="block font-medium text-surface/95 hover:text-gold transition-colors"
                  >
                    {companyInfo.contacts.secondaryPhone}
                  </a>
                </div>
              </div>

              <a
                href={companyInfo.contacts.emailHref}
                className="flex items-center gap-3 rounded-xl bg-navy-light/55 border border-surface/10 p-3 hover:border-gold/40 group transition-colors"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-xs">
                  <GmailIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-footer-text">
                    Official Email
                  </span>
                  <span className="block text-xs sm:text-sm font-medium text-surface/95 group-hover:text-gold transition-colors break-all sm:break-words">
                    {companyInfo.contacts.email}
                  </span>
                </div>
              </a>

              {/* Connected Social Pages */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Adzura Educational Service on Instagram"
                  className="group flex items-center gap-2.5 rounded-xl bg-navy-light/55 border border-surface/10 p-2.5 hover:border-gold/40 transition-colors"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 p-1">
                    <InstagramIcon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-footer-text">
                      Follow
                    </span>
                    <span className="block truncate text-xs font-bold text-surface group-hover:text-gold transition-colors">
                      Instagram
                    </span>
                  </div>
                </a>

                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Adzura Educational Service on Facebook"
                  className="group flex items-center gap-2.5 rounded-xl bg-navy-light/55 border border-surface/10 p-2.5 hover:border-gold/40 transition-colors"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 p-1">
                    <FacebookIcon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-footer-text">
                      Follow
                    </span>
                    <span className="block truncate text-xs font-bold text-surface group-hover:text-gold transition-colors">
                      Facebook
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-surface/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-footer-text">
          <p>
            © {currentYear} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p>
              Estimated cutoffs and college information should always be verified against official notifications.
            </p>
            <Link
              to="/admin"
              className="text-surface/80 hover:text-gold font-semibold underline underline-offset-4 transition-colors shrink-0"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
