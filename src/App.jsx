import { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import SmoothScroll from './lib/smoothScroll';
import ContentProvider from './lib/content';
import EnquiryProvider from './lib/enquiry';
import ThemeProvider from './lib/theme';
import Layout from './components/layout/Layout';
import LoadingScreen from './components/effects/LoadingScreen';
import AmbientBackground from './components/effects/AmbientBackground';
import Cursor from './components/effects/Cursor';
import Home from './pages/Home';

// Lazy-load inner pages + the whole admin area.
const About = lazy(() => import('./pages/About'));
const Facilities = lazy(() => import('./pages/Facilities'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Admin = lazy(() => import('./admin/Admin'));

function PageFallback() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-gold" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/admin/*" element={<Admin />} />
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="facilities" element={<Facilities />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin) {
      setLoading(false);
      return;
    }
    if (document.readyState === 'complete') {
      const t = setTimeout(() => setLoading(false), 2200);
      return () => clearTimeout(t);
    }
    const done = () => setTimeout(() => setLoading(false), 600);
    window.addEventListener('load', done);
    const t = setTimeout(() => setLoading(false), 3500);
    return () => {
      window.removeEventListener('load', done);
      clearTimeout(t);
    };
  }, [isAdmin]);

  return (
    <ThemeProvider>
      <ContentProvider>
      <SmoothScroll>
        <EnquiryProvider>
          {!isAdmin && <AmbientBackground />}
          {!isAdmin && <Cursor />}
          {!isAdmin && <AnimatePresence>{loading && <LoadingScreen key="loader" />}</AnimatePresence>}
          <AnimatedRoutes />
        </EnquiryProvider>
      </SmoothScroll>
      </ContentProvider>
    </ThemeProvider>
  );
}
