import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [showButton, setShowButton] = useState(false);

  // Scroll to top or hash target on navigation
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  // Toggle floating back-to-top button
  useEffect(() => {
    const onScroll = () => {
      setShowButton(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!showButton) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-navy text-surface shadow-card-hover border border-surface/15 hover:bg-teal transition-all duration-200 cursor-pointer"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
