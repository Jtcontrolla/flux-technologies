import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/Landing_Page";
import ServicePage from "./pages/Service_Page";
import WorkPage from "./pages/Work_Page";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";


function App() {
  

  return (
    <Router basename="/">
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/work" element={<WorkPage />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
