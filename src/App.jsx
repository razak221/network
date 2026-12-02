import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWidget from './components/FloatingWidget';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import { Analytics } from '@vercel/analytics/react';

// Primary landing kept eager for instant first paint; sub-routes split on demand
import HomePage from './pages/HomePage';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const QuoteBuilderPage = lazy(() => import('./pages/QuoteBuilderPage'));
const ManpowerPage = lazy(() => import('./pages/ManpowerPage'));
const ProductionPage = lazy(() => import('./pages/ProductionPage'));
const MallOperationsPage = lazy(() => import('./pages/MallOperationsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const BespokePage = lazy(() => import('./pages/BespokePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminBossPage = lazy(() => import('./pages/AdminBossPage'));

function RouteLoaderFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 bg-[#FAF9F5] text-slate-600">
      <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
      <span className="text-xs font-mono tracking-wider uppercase text-slate-500">
        Loading Architectural Workspace...
      </span>
    </div>
  );
}

const ROUTE_SEO = {
  '/': {
    title: 'Pristine Decore | Turnkey Civil Construction & Luxury Interior Architecture',
    description: 'Pristine Decore (pristinedecore.com) - Premier atelier for turnkey civil construction, bespoke residential villas, luxury interior architecture, Italian modular kitchens, and corporate commercial fitouts with 10-year structural warranty.'
  },
  '/landing': {
    title: 'Pristine Decore | Flagship Luxury Architecture & Turnkey Design Atelier',
    description: 'Bespoke luxury interior architecture, Italian modular kitchens, master dressing suites, educational campuses, and turnkey civil construction with 10-year structural warranty.'
  },
  '/vip': {
    title: 'VIP Architectural Consultation & Site Audit | Pristine Decore',
    description: 'Book private architectural consultation and on-site laser inspection with senior civil and interior architects from Pristine Decore.'
  },
  '/quote': {
    title: 'Cost Estimator & BOQ Studio | Pristine Decore',
    description: 'Calculate civil construction and interior design budgets by sq.ft, finish tier, and architectural scope with transparent itemized BOQ breakdowns.'
  },
  '/builder': {
    title: 'Cost Estimator & BOQ Studio | Pristine Decore',
    description: 'Calculate civil construction and interior design budgets by sq.ft, finish tier, and architectural scope with transparent itemized BOQ breakdowns.'
  },
  '/manpower': {
    title: 'Turnkey Civil Construction & Architecture | Pristine Decore',
    description: 'Certified civil construction, seismic-compliant RCC framing, structural engineering, foundation piling, and complete MEP coordination with 10-year warranty.'
  },
  '/production': {
    title: 'Luxury Interior Architecture & Custom Joinery | Pristine Decore',
    description: 'Bespoke residential and commercial interior architecture: Italian marble flooring, Blum-hardware modular kitchens, fluted wood wall panelling, and false ceilings.'
  },
  '/mall-operations': {
    title: 'Commercial Fitouts & Engineering Standards | Pristine Decore',
    description: 'Turnkey corporate office fitouts, luxury retail boutiques, acoustic drywall partitioning, central HVAC, and building authority compliance.'
  },
  '/gallery': {
    title: 'Architecture & Interior Design Portfolio | Pristine Decore',
    description: 'Explore completed luxury villas, penthouse interiors, designer modular kitchens, and prestige corporate office fitouts by Pristine Decore.'
  },
  '/bespoke': {
    title: 'Bespoke Joinery & Rare Materials Concierge | Pristine Decore',
    description: 'Source exotic bookmatched Italian marble, custom brass hardware, solid teakwood architectural millwork, and automated smart-home glass.'
  },
  '/about': {
    title: 'About The Studio & Architectural Governance | Pristine Decore',
    description: 'Learn about Pristine Decore studio disciplines, 10-year structural engineering warranties, transparent fixed-price BOQs, and master craftsmanship.'
  },
  '/contact': {
    title: 'Studio Consultation & Site Booking Desk | Pristine Decore',
    description: 'Book an architectural consultation or schedule a site measurement inspection with Pristine Decore civil engineering and interior design desks.'
  },
  '/adminboss': {
    title: 'Admin Command Portal | Pristine Decore',
    description: 'Secure management portal for Pristine Decore architectural inquiries and client project estimations.'
  }
};

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.toLowerCase().startsWith('/adminboss');

  React.useEffect(() => {
    const route = location.pathname.toLowerCase();
    const seo = ROUTE_SEO[route] || ROUTE_SEO['/'];
    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', `https://pristinedecore.com${location.pathname}`);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', `https://pristinedecore.com${location.pathname}`);
  }, [location.pathname]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F5] text-slate-800 flex flex-col font-sans selection:bg-amber-200 selection:text-amber-950">
      {/* Render public Navbar on consumer routes */}
      {!isAdminRoute && <Navbar />}

      {/* Main Multi-Page Dynamic Route View */}
      <main className="flex-grow">
        <Suspense fallback={<RouteLoaderFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/vip" element={<LandingPage />} />
            <Route path="/quote" element={<QuoteBuilderPage />} />
            <Route path="/builder" element={<QuoteBuilderPage />} />
            <Route path="/manpower" element={<ManpowerPage />} />
            <Route path="/production" element={<ProductionPage />} />
            <Route path="/mall-operations" element={<MallOperationsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/bespoke" element={<BespokePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Secret Private Admin Route */}
            <Route path="/adminboss" element={<AdminBossPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>

      {/* Render public Footer and Floating Quick Action on consumer routes */}
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingWidget />}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <AppContent />
        <Analytics />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
