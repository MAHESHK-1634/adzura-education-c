import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from '../common/ScrollToTop';

export function Layout({ children }) {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-ivory text-navy">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
