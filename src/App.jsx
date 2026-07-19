import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";

import Home from "./pages/Home";
import WomenSafety from "./pages/projects/WomenSafety";
import CyberSecurity from "./pages/projects/CyberSecurity";
import HairDetection from "./pages/projects/HairDetection";
import IntroScreen from "./components/IntroScreen";

function App() {
  const [hasEntered, setHasEntered] = useState(() => {
    // Determine synchronously on initial render to prevent layout flashing
    return !!sessionStorage.getItem("introPlayed");
  });

  const handleEnter = () => {
    sessionStorage.setItem("introPlayed", "true");
    setHasEntered(true);
  };

  return (
    <BrowserRouter>
      {!hasEntered && <IntroScreen onEnter={handleEnter} />}
      
      <SmoothScroll>
        <ScrollToTop />
        <ScrollProgress />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/women-safety" element={<WomenSafety />} />
          <Route path="/projects/cyber-security" element={<CyberSecurity />} />
          <Route path="/projects/hair-detection" element={<HairDetection />} />
        </Routes>
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default App;