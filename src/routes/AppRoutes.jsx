import { Suspense, lazy, useEffect, useRef } from 'react';
import { ArrowRight, Home as HomeIcon, SearchX } from 'lucide-react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { LoadingState } from '../components/common/LoadingState';
import { Layout } from '../components/layout/Layout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Home } from '../pages/Home';

// Keep Home eager for instant first paint; code-split secondary routes
const About = lazy(() =>
  import('../pages/About').then((m) => ({ default: m.About }))
);
const Colleges = lazy(() =>
  import('../pages/Colleges').then((m) => ({ default: m.Colleges }))
);
const CollegeDetails = lazy(() =>
  import('../pages/CollegeDetails').then((m) => ({ default: m.CollegeDetails }))
);
const CutoffCalculator = lazy(() =>
  import('../pages/CutoffCalculator').then((m) => ({ default: m.CutoffCalculator }))
);
const BookCounselling = lazy(() =>
  import('../pages/BookCounselling').then((m) => ({ default: m.BookCounselling }))
);
const FAQs = lazy(() =>
  import('../pages/FAQs').then((m) => ({ default: m.FAQs }))
);
const Contact = lazy(() =>
  import('../pages/Contact').then((m) => ({ default: m.Contact }))
);
const AdminApp = lazy(() =>
  import('../admin/AdminApp').then((m) => ({ default: m.AdminApp }))
);

function RouteLoadingFallback() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-24">
      <LoadingState message="Loading page..." />
    </div>
  );
}

function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on Adzura Educational Service.',
    noindex: true,
  });

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-soft border-b border-border">
      <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-8 sm:p-12 text-center shadow-card">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-soft text-teal border border-teal/20">
          <SearchX className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-teal">
          404 • Page Not Found
        </p>
        <h1 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-navy">
          We Could Not Find That Page
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-slate leading-relaxed">
          The link you opened may have moved or is no longer available. Continue exploring Adzura Educational Service below.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <Button to="/" variant="primary" size="lg" className="w-full sm:w-auto">
            <HomeIcon className="h-4 w-4" aria-hidden="true" />
            Go to Home
          </Button>
          <Button to="/colleges" variant="outline" size="lg" className="w-full sm:w-auto">
            Explore Colleges
            <ArrowRight className="h-4 w-4 text-teal" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export function AppRoutes() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const initialNavigationRef = useRef(true);

  useEffect(() => {
    if (initialNavigationRef.current) {
      initialNavigationRef.current = false;
      return;
    }
    if (!isAdminRoute && typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location.pathname, isAdminRoute]);

  if (isAdminRoute) {
    return (
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <Layout>
      <Suspense fallback={<RouteLoadingFallback />}>
        <div key={location.pathname} className="page-enter">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/colleges/:slug" element={<CollegeDetails />} />
            <Route path="/cutoff-calculator" element={<CutoffCalculator />} />
            <Route path="/book-counselling" element={<BookCounselling />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </Suspense>
    </Layout>
  );
}
