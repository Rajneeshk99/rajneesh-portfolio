import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import SmoothScroll from "./components/SmoothScroll";

import Home from "./pages/Home";
import OmegaEnergy from "./pages/projects/OmegaEnergy";
import CuimsAutomation from "./pages/projects/CuimsAutomation";
import WomenSafetySystem from "./pages/projects/WomenSafetySystem";
import WomenSafety from "./pages/projects/WomenSafety";
import AirQuality from "./pages/projects/AirQuality";
import ProjectDetail from "./pages/projects/ProjectDetail";

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Dedicated Project Case Study Routes */}
          <Route path="/projects/omega-energy" element={<OmegaEnergy />} />
          <Route path="/projects/cuims-automation" element={<CuimsAutomation />} />
          <Route path="/projects/women-safety-system" element={<WomenSafetySystem />} />
          <Route path="/projects/women-safety" element={<WomenSafety />} />
          <Route path="/projects/air-quality-monitoring" element={<AirQuality />} />
          <Route path="/projects/air-quality" element={<AirQuality />} />

          {/* Dynamic Project Fallback Route */}
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
        </Routes>
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default App;
