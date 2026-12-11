import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/Landing_Page";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomeLoader from "./components/HomeLoader";
import { ThemeProvider } from './lib/theme';

// Secondary routes are split into their own chunks.
const ServicePage = lazy(() => import("./pages/Service_Page"));
const AboutPage = lazy(() => import("./pages/About_Page"));
const WorkPage = lazy(() => import("./pages/Work_Page"));
const PricingPage = lazy(() => import("./pages/Pricing_Page"));
const ContactPage = lazy(() => import("./pages/Contact_Page"));
const PrivacyPolicyPage = lazy(() => import("./pages/Privacy_Policy_Page"));

function RouteFallback() {
  return <div className="min-h-[100svh]" aria-busy="true" />;
}

function AppRoutes() {
  const location = useLocation();
  const [loaderDone, setLoaderDone] = React.useState(false);

  return (
    <>
      {location.pathname === '/' && !loaderDone && <HomeLoader onDone={() => setLoaderDone(true)} />}
      <main id="main">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router basename="/">
        <ScrollToTop />
        <Navbar />
        <AppRoutes />
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
