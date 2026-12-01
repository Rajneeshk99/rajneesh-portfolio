<<<<<<< HEAD
import { lazy, Suspense } from "react";
=======
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import SmoothScroll from "./components/SmoothScroll";

import Home from "./pages/Home";
<<<<<<< HEAD

const OmegaEnergy = lazy(() => import("./pages/projects/OmegaEnergy"));
const CuimsAutomation = lazy(() => import("./pages/projects/CuimsAutomation"));
const WomenSafetySystem = lazy(() =>
  import("./pages/projects/WomenSafetySystem")
);
const WomenSafety = lazy(() => import("./pages/projects/WomenSafety"));
const AirQuality = lazy(() => import("./pages/projects/AirQuality"));
const ProjectDetail = lazy(() => import("./pages/projects/ProjectDetail"));

function RouteFallback() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-7 h-7 rounded-full border-2 border-[#e8eaed] border-t-[#1a73e8] animate-spin" />
    </div>
  );
}
=======
import OmegaEnergy from "./pages/projects/OmegaEnergy";
import CuimsAutomation from "./pages/projects/CuimsAutomation";
import WomenSafetySystem from "./pages/projects/WomenSafetySystem";
import WomenSafety from "./pages/projects/WomenSafety";
import AirQuality from "./pages/projects/AirQuality";
import ProjectDetail from "./pages/projects/ProjectDetail";
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <ScrollToTop />

<<<<<<< HEAD
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Dedicated Project Case Study Routes */}
            <Route path="/projects/omega-energy" element={<OmegaEnergy />} />
            <Route
              path="/projects/cuims-automation"
              element={<CuimsAutomation />}
            />
            <Route
              path="/projects/women-safety-system"
              element={<WomenSafetySystem />}
            />
            <Route path="/projects/women-safety" element={<WomenSafety />} />
            <Route
              path="/projects/air-quality-monitoring"
              element={<AirQuality />}
            />
            <Route path="/projects/air-quality" element={<AirQuality />} />

            {/* Dynamic Project Fallback Route */}
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
          </Routes>
        </Suspense>
=======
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
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default App;
