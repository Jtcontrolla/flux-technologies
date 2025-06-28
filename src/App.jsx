import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/Landing_Page";
import ServicePage from "./pages/Service_Page";

function App() {
  

  return (
    <Router basename="/Flux-Technologies">
      <Navbar/>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services" element={<ServicePage />} />
      </Routes>
    </Router>
  )
}

export default App
