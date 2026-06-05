import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/Landing_Page";
import ServicePage from "./pages/Service_Page";
import AboutPage from "./pages/About_Page";
import WorkPage from "./pages/Work_Page";
import PricingPage from "./pages/Pricing_Page";
import ContactPage from "./pages/Contact_Page";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomeLoader from "./components/HomeLoader";
import PrivacyPolicyPage from "./pages/Privacy_Policy_Page";


function AppRoutes() {
  const location = useLocation();
  const [loaderDone, setLoaderDone] = React.useState(false);

  return (
    <>
      {location.pathname === '/' && !loaderDone && <HomeLoader onDone={() => setLoaderDone(true)} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

      </Routes>
    </>
  );
}

function App() {
  return (
    <Router basename="/">
      <ScrollToTop />
      <Navbar />
      <AppRoutes />
      <Footer />
    </Router>
  );
}

export default App;

