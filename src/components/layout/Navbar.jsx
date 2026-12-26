import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck2, Menu } from 'lucide-react';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { NAV_LINKS } from '../../data/company';
import { useCompanyInfo } from '../../hooks/useCompanyInfo';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { buildWhatsAppChatUrl } from '../../utils/whatsapp';
import { Button } from '../common/Button';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { MobileNavbar } from './MobileNavbar';

export function Navbar() {
  const isScrolled = useScrollPosition(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const companyInfo = useCompanyInfo();
  const whatsappUrl = buildWhatsAppChatUrl(
    companyInfo.contacts.whatsappPhone || companyInfo.contacts.primaryPhone,
    'Hello Adzura Educational Service, I would like guidance regarding college admissions.'
  );

  const hasDarkHero = [
    '/',
    '/about',
    '/colleges',
    '/cutoff-calculator',
    '/faqs',
    '/contact',
  ].includes(location.pathname);
  const isTransparent = hasDarkHero && !isScrolled;

  const isNavItemActive = (path) => {
    if (path === '/colleges') {
      return location.pathname.startsWith('/colleges');
    }
    return location.pathname === path;
  };

  return (
    <>
      <header
        className={`${
          hasDarkHero ? 'fixed top-0 inset-x-0' : 'sticky top-0'
        } z-40 w-full max-w-full overflow-x-clip transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#0F1F3D]/85 via-[#0F1F3D]/40 to-transparent border-b border-transparent'
            : 'bg-[#0F1F3D]/95 backdrop-blur-md border-b border-white/12 shadow-header'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-[64px] lg:h-[76px] items-center justify-between gap-3">
            {/* Brand Identity */}
            <Link
              to="/"
              className="flex min-w-0 items-center gap-2.5 sm:gap-3 shrink group rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B942]"
              aria-label="Adzura Educational Service Home"
            >
              <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-105">
                <img
                  src={adzuraLogo}
                  alt="Adzura Educational Service logo"
                  className="h-8 w-10 sm:h-9 sm:w-11 object-contain"
                />
              </span>
              <div className="min-w-0 leading-none">
                <div className="flex items-center gap-1.5">
                  <span className="truncate font-heading text-base sm:text-[18px] font-extrabold tracking-tight text-white">
                    Adzura
                  </span>
                  <span className="shrink-0 rounded-full border border-[#F5B942]/45 bg-white/10 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold tracking-wider text-[#F5B942] whitespace-nowrap">
                    Since 2021
                  </span>
                </div>
                <span className="mt-0.5 block truncate text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#F5B942]">
                  Educational Service
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className={`hidden xl:flex items-center transition-all duration-300 ${
                isTransparent
                  ? 'gap-1 rounded-full p-1 bg-white/10 border border-white/15 backdrop-blur-md'
                  : 'gap-2 rounded-none border-0 bg-transparent p-0'
              }`}
              aria-label="Primary Navigation"
            >
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3.5 py-2 text-[13.5px] transition-all whitespace-nowrap ${
                      isTransparent
                        ? active
                          ? 'rounded-full bg-white text-navy font-semibold shadow-xs'
                          : 'rounded-full text-white/90 font-medium hover:text-white hover:bg-white/10'
                        : active
                          ? 'relative text-[#F5B942] font-semibold after:absolute after:bottom-0.5 after:left-3.5 after:right-3.5 after:h-[2px] after:rounded-full after:bg-[#F5B942]'
                          : 'text-white/90 font-medium hover:text-[#F5B942]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop WhatsApp + Always-Yellow CTA */}
            <div className="hidden xl:flex items-center gap-2.5 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs ring-1 ring-white/25 hover:bg-[#1EB958] hover:scale-105 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B942]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>

              <Button
                to="/book-counselling"
                variant="gold"
                size="md"
                className="cta-book-pulse group rounded-full !bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f] hover:scale-[1.03] font-bold shadow-xs"
              >
                <CalendarCheck2
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Book Counselling</span>
              </Button>
            </div>

            {/* Mobile / Tablet Controls */}
            <div className="flex xl:hidden items-center gap-2 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs ring-1 ring-white/25 hover:bg-[#1EB958] transition-all"
              >
                <WhatsAppIcon className="h-5 w-5 sm:h-4.5 sm:w-4.5" />
              </a>

              <div className="hidden sm:block">
                <Button
                  to="/book-counselling"
                  variant="gold"
                  size="sm"
                  className="cta-book-pulse group rounded-full !bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f] hover:scale-[1.03] font-bold"
                >
                  <CalendarCheck2
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>Book Counselling</span>
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/12 text-white hover:bg-white/22 transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNavbar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
