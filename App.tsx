import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Newsletter from '@/components/Newsletter';
import Home from '@/pages/Home';
import Category from '@/pages/Category';
import ArticlePage from '@/pages/ArticlePage';
import SearchResults from '@/pages/SearchResults';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Legal from '@/pages/Legal';
import Admin from '@/pages/Admin';

const TITLES: Record<string, string> = {
  '/': 'Naija Digital Guide | Learn Digital Skills. Discover AI.',
  '/about': 'About Us | Naija Digital Guide',
  '/contact': 'Contact Us | Naija Digital Guide',
  '/privacy-policy': 'Privacy Policy | Naija Digital Guide',
  '/terms': 'Terms of Use | Naija Digital Guide',
  '/admin': 'Admin | Naija Digital Guide',
};

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const title = TITLES[location.pathname];
    document.title = title ?? 'Naija Digital Guide';
  }, [location.pathname]);

  return null;
}

function NotFound() {
  return (
    <div className="container-site py-24 text-center">
      <p className="text-6xl font-black text-navy-200">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-navy-900">
        Page not found
      </h1>
      <p className="mt-3 text-slate-600">
        The page you are looking for does not exist or has moved.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to homepage
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:slug" element={<Category />} />
            <Route path="/article/:slug" element={<ArticlePage />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<Legal page="privacy" />} />
            <Route path="/terms" element={<Legal page="terms" />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Newsletter />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
