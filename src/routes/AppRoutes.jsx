import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingState } from '../components/common/LoadingState';
import { Layout } from '../components/layout/Layout';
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

function RouteLoadingFallback() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-24">
      <LoadingState message="Loading page..." />
    </div>
  );
}

function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <section className="py-20 px-4 sm:px-6 max-w-2xl mx-auto">
      <EmptyState
        title="Page Not Found"
        description="The page you requested could not be found. Use the navigation bar or return to the Adzura Educational Service home page."
        actionLabel="Go to Home"
        onAction={() => navigate('/')}
      />
    </section>
  );
}

export function AppRoutes() {
  const location = useLocation();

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
