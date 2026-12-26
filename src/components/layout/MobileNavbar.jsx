import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronRight, Phone, X } from 'lucide-react';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { NAV_LINKS } from '../../data/company';
import { useCompanyInfo } from '../../hooks/useCompanyInfo';
import { buildWhatsAppChatUrl } from '../../utils/whatsapp';
import { Button } from '../common/Button';
import { GmailIcon } from '../common/GmailIcon';
import { FacebookIcon, InstagramIcon } from '../common/SocialIcons';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

export function MobileNavbar({ isOpen, onClose }) {
  const location = useLocation();
  const companyInfo = useCompanyInfo();
  const whatsappUrl = buildWhatsAppChatUrl(
    companyInfo.contacts.whatsappPhone || companyInfo.contacts.primaryPhone,
    'Hello Adzura Educational Service, I would like guidance regarding college admissions.'
  );
  const instagramUrl =
    companyInfo.socials?.instagramUrl ||
    'https://www.instagram.com/adzura_educational_service/';
  const facebookUrl =
    companyInfo.socials?.facebookUrl ||
    'https://www.facebook.com/p/Adzura-Educational-service-61585235592854/';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isNavItemActive = (path) => {
    if (path === '/colleges') {
      return location.pathname.startsWith('/colleges');
    }
    return location.pathname === path;
  };

  return (
    <div
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      <div
        className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="animate-slide-in-right fixed inset-y-0 right-0 flex w-[min(88vw,340px)] flex-col bg-surface shadow-2xl border-l border-border">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-soft">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
            <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs border border-border">
              <img
                src={adzuraLogo}
                alt="Adzura Educational Service logo"
                className="h-8 w-10 object-contain"
              />
            </span>
            <div className="leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-base font-extrabold text-navy">
                  Adzura
                </span>
                <span className="rounded-full border border-teal/25 bg-teal-soft px-2 py-0.5 text-[9px] font-bold tracking-wider text-teal whitespace-nowrap">
                  Since 2021
                </span>
              </div>
              <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-teal">
                Educational Service
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-navy hover:text-teal hover:bg-teal-soft cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1" aria-label="Mobile Links">
          {NAV_LINKS.map((item) => {
            const active = isNavItemActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                  active
                    ? 'bg-teal-soft text-teal font-semibold border border-teal/20'
                    : 'text-navy hover:bg-teal-soft/60 hover:text-teal'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight
                  className={`h-4 w-4 ${active ? 'text-teal' : 'text-slate'}`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        {/* Bottom Sticky Counselling CTA & Confirmed Contacts */}
        <div className="border-t border-border bg-soft p-5 space-y-3">
          <div className="space-y-2.5">
            <Button
              to="/book-counselling"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={onClose}
            >
              Book Counselling
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="w-full !bg-[#15803D] !text-white hover:!bg-[#166534]"
              onClick={onClose}
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              Chat on WhatsApp
            </Button>
          </div>

          <div className="space-y-2 text-xs text-slate">
            <p className="font-bold text-navy">{companyInfo.counsellor.displayName}</p>
            <div className="flex flex-wrap gap-3 tabular-nums">
              <a
                href={companyInfo.contacts.primaryPhoneHref}
                className="inline-flex items-center gap-1.5 text-navy font-medium hover:text-teal"
              >
                <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                {companyInfo.contacts.primaryPhone}
              </a>
              <a
                href={companyInfo.contacts.secondaryPhoneHref}
                className="inline-flex items-center gap-1.5 text-navy font-medium hover:text-teal"
              >
                {companyInfo.contacts.secondaryPhone}
              </a>
            </div>
            <a
              href={companyInfo.contacts.emailHref}
              className="flex items-center gap-2 text-slate hover:text-teal break-words"
            >
              <GmailIcon className="h-4 w-4 shrink-0" />
              {companyInfo.contacts.email}
            </a>

            <div className="flex items-center gap-2 pt-1.5">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-navy hover:border-teal/40 hover:text-teal transition-colors"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>Instagram</span>
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-navy hover:border-teal/40 hover:text-teal transition-colors"
              >
                <FacebookIcon className="h-4 w-4 shrink-0" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
