import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const features = [
  {
    icon: "📸",
    title: "Image Upload & Camera Capture",
    description:
      "Seamlessly upload high-resolution scalp images or capture them directly using the integrated webcam module.",
  },
  {
    icon: "🧠",
    title: "CNN Scalp Analysis",
    description:
      "Deep learning model evaluates hair follicle distribution, calculates density ratio, and identifies bald patches.",
  },
  {
    icon: "📊",
    title: "Stage Classification",
    description:
      "AI categorizes hair loss severity into Norwood scale stages (Normal, Mild, Moderate, Severe) to aid early intervention.",
  },
  {
    icon: "💡",
    title: "Personalized Insights",
    description:
      "Provides actionable dietary, styling, and dermatological guidelines customized to your diagnostic outcomes.",
  },
];

const techStack = [
  "TensorFlow",
  "OpenCV",
  "Python",
  "React.js",
  "Flask / FastAPI",
  "NumPy",
  "Firebase",
  "MongoDB",
];

// 1. Hardware Accelerated Zoom Section Wrapper for Lag-Free Immersive Scroll Journey
function ZoomSection({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Kept limits close to prevent subpixel font calculations and layout shift
  const scale = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [0.93, 1, 1, 1.07]);
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className="w-full relative z-10 origin-center will-change-[transform,opacity] [transform:translateZ(0)]"
    >
      {children}
    </motion.div>
  );
}

// 2. Clinical Diagnosis Typewriter Text Component
function ClinicalText({ text, delay = 0, className = "" }) {
  const [displayedText, setDisplayedText] = useState("");
  const [trigger, setTrigger] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTrigger(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!trigger) return;
    let timer;
    let currentIndex = 0;
    
    const startTimeout = setTimeout(() => {
      timer = setInterval(() => {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
        if (currentIndex >= text.length) {
          clearInterval(timer);
        }
      }, 25);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(timer);
    };
  }, [trigger, text, delay]);

  return (
    <span ref={containerRef} className={className}>
      {displayedText}
      {displayedText.length < text.length && (
        <span className="animate-[ping_0.8s_infinite] text-amber-500 ml-0.5">|</span>
      )}
    </span>
  );
}

// 3. Biological Hair Fall Background Canvas
function HairFallCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize falling hair strands
    const hairsCount = 38;
    const hairs = [];

    for (let i = 0; i < hairsCount; i++) {
      hairs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: 18 + Math.random() * 22,
        speedY: 0.4 + Math.random() * 0.7,
        swaySpeed: 0.01 + Math.random() * 0.015,
        swayRange: 8 + Math.random() * 10,
        swayOffset: Math.random() * 100,
        curveFactor: (Math.random() - 0.5) * 10,
        color: Math.random() > 0.5 ? "rgba(217, 119, 6, 0.08)" : "rgba(120, 53, 4, 0.12)",
      });
    }

    // Initialize rising follicle nutrient particles
    const particlesCount = 25;
    const particles = [];
    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: 1 + Math.random() * 1.5,
        speedY: -(0.15 + Math.random() * 0.35),
        speedX: (Math.random() - 0.5) * 0.25,
        color: "rgba(245, 158, 11, 0.08)",
      });
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    const parent = canvas.parentElement;
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mouseleave", handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mouse = mouseRef.current;

      // Draw Hairs
      hairs.forEach((hair) => {
        hair.y += hair.speedY;
        hair.swayOffset += hair.swaySpeed;
        
        const currentX = hair.x + Math.sin(hair.swayOffset) * hair.swayRange;

        let finalX = currentX;
        let finalY = hair.y;
        if (mouse.x !== null) {
          const dx = mouse.x - currentX;
          const dy = mouse.y - hair.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            const force = (110 - dist) / 110;
            finalX -= (dx / dist) * force * 18;
            finalY -= (dy / dist) * force * 8;
          }
        }

        ctx.beginPath();
        ctx.moveTo(finalX, finalY);
        const cx = finalX + hair.curveFactor;
        const cy = finalY + hair.length / 2;
        const ex = finalX + (hair.curveFactor * 0.5);
        const ey = finalY + hair.length;
        
        ctx.quadraticCurveTo(cx, cy, ex, ey);
        ctx.strokeStyle = hair.color;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        if (hair.y > canvas.height + 40) {
          hair.y = -40;
          hair.x = Math.random() * canvas.width;
        }
      });

      // Draw Follicle Particles
      particles.forEach((part) => {
        part.y += part.speedY;
        part.x += part.speedX;

        ctx.beginPath();
        ctx.arc(part.x, part.y, part.radius, 0, Math.PI * 2);
        ctx.fillStyle = part.color;
        ctx.fill();

        if (part.y < -10) {
          part.y = canvas.height + 10;
          part.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      parent.removeEventListener("mousemove", handleMouseMove);
      parent.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />;
}

// 4. Fully Interactive Hair Health & Scalp Analyzer Widget
function HairAnalyzerWidget() {
  const [density, setDensity] = useState(65);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [isLaserActive, setIsLaserActive] = useState(false);
  const [scanStateText, setScanStateText] = useState("READY FOR SCAN");
  const [diagnosedStage, setDiagnosedStage] = useState("Stage 2 - Mild Recession");
  const [follicleCount, setFollicleCount] = useState(78);
  const [hydration, setHydration] = useState(64);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const count = Math.round(density * 1.3 + 15);
    setFollicleCount(count);
    
    const hyd = Math.round(45 + density * 0.45);
    setHydration(hyd);

    if (density < 30) {
      setDiagnosedStage("Severe Hair Fall (🔴 High Risk)");
    } else if (density < 50) {
      setDiagnosedStage("Moderate Hair Fall (⚠️ Medium Stage)");
    } else if (density < 75) {
      setDiagnosedStage("Mild Hair Fall (⚠️ Early Stage)");
    } else {
      setDiagnosedStage("Normal Hair (✅ Healthy)");
    }
  }, [density]);

  const handleStartScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setShowResults(false);
    setScanProgress(0);
    setScanStateText("INITIALIZING CAMERA...");

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        const next = prev + 4;
        
        if (next === 20) setScanStateText("CALIBRATING RESOLUTION...");
        if (next === 40) setScanStateText("MAPPING FOLLICLE VECTOR NETS...");
        if (next === 60) setScanStateText("IDENTIFYING SEBUM LAYER...");
        if (next === 80) setScanStateText("ANALYZING DENSITY VALUE...");

        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsScanning(false);
            setShowResults(true);
            setScanStateText("SCAN COMPLETED");
          }, 300);
          return 100;
        }
        return next;
      });
    }, 80);
  };

  const renderHairs = () => {
    const hairsCount = Math.round(density / 3.5 + 8);
    const elements = [];
    
    for (let i = 0; i < hairsCount; i++) {
      const startX = 25 + (i * 12) % 150;
      const startY = 15 + (i * 24) % 110;
      const controlX = startX + (i % 2 === 0 ? 10 : -10);
      const controlY = startY + 30;
      const endX = startX + (i % 3 === 0 ? 15 : -15);
      const endY = startY + 60;
      
      elements.push(
        <g key={i}>
          <path
            d={`M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`}
            fill="none"
            stroke="#1c1917"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx={startX}
            cy={startY}
            r="1.8"
            fill="#f59e0b"
            opacity="0.85"
          />
          {isScanning && scanProgress > (startY / 150) * 100 && (
            <rect
              x={Math.min(startX, endX) - 5}
              y={startY - 3}
              width="25"
              height="45"
              fill="none"
              stroke="#d97706"
              strokeWidth="0.8"
              strokeDasharray="4 2"
              className="animate-pulse"
            />
          )}
        </g>
      );
    }
    return elements;
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col lg:flex-row gap-8 items-center justify-center font-sans text-white select-none">
      
      {/* 1. LEFT CARD: Scalp Hydration Glassmorphic panel */}
      <motion.div 
        whileHover={{ y: -5 }}
        className="w-64 bg-[#0a0a0a]/90 border border-amber-500/10 rounded-2xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-md text-center flex flex-col items-center gap-4 relative group"
      >
        <div className="text-[10px] uppercase font-mono tracking-widest text-amber-500/60">[HYDRATION MONITOR]</div>
        
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="16" fill="none" stroke="#141414" strokeWidth="2.5" />
            <motion.circle
              cx="18" cy="18" r="16" fill="none"
              stroke="#d97706"
              strokeWidth="2.5"
              strokeDasharray={`${hydration} ${100 - hydration}`}
              strokeDashoffset="0"
              transition={{ duration: 0.6 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <svg className="w-8 h-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.105-6 11.5-6 11.5s-6-4.395-6-11.5a6 6 0 1112 0z" />
            </svg>
          </div>
        </div>

        <div>
          <div className="text-2xl font-bold font-mono text-amber-400">{hydration}%</div>
          <div className="text-xs text-gray-400 mt-1">SCALP HYDRATION</div>
        </div>
        <div className="text-[10px] text-gray-500 font-mono">STATUS: {hydration > 60 ? "NORMAL" : "DRY SCALP"}</div>
      </motion.div>

      {/* 2. CENTER PIECE: Smartphone Diagnosis Frame */}
      <div className="relative w-[310px] h-[610px] bg-[#0c0c0c] border-[5px] border-[#1c1917] rounded-[40px] shadow-[0_0_50px_rgba(217,119,6,0.12)] flex flex-col overflow-hidden">
        
        {/* Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-[#1c1917] rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-12 h-1 bg-[#292524] rounded-full" />
        </div>

        {/* Screen Header */}
        <div className="pt-8 px-5 pb-3 border-b border-[#1c1917] flex justify-between items-center bg-[#070707] z-10 font-mono">
          <span className="text-[9px] tracking-widest text-amber-500 font-bold">HAIRGUARD AI</span>
          <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
        </div>

        {/* Scalp Camera Viewport */}
        <div className="flex-1 bg-[#141414] relative flex flex-col justify-between overflow-hidden">
          
          {/* Laser grids */}
          {isLaserActive && (
            <div className="absolute inset-0 z-30 bg-red-500/10 pointer-events-none flex flex-wrap justify-around p-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping opacity-60" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
          )}

          {/* Scanner Line */}
          {isScanning && (
            <motion.div
              animate={{ y: ["0px", "280px", "0px"] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_#f59e0b] opacity-80 z-20 pointer-events-none"
            />
          )}

          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#1c1917_0.8px,transparent_0.8px)] [background-size:12px_12px] opacity-40 z-0" />

          {/* Hairs SVG */}
          <svg className="w-full h-[250px] z-10 relative mt-4 overflow-visible" viewBox="0 0 200 150">
            {renderHairs()}
          </svg>

          {/* Dynamic recommendations output inside viewport if results are ready */}
          {showResults && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-0 z-20 bg-black/90 p-4 font-mono text-[9px] text-amber-400 flex flex-col justify-between"
            >
              <div>
                <div className="text-[10px] font-bold border-b border-amber-500/20 pb-1 mb-2 text-white flex justify-between">
                  <span>ANALYSIS DIAGNOSTIC</span>
                  <span className="text-emerald-400">CONFIDENCE: 96.3%</span>
                </div>
                <div className="space-y-1.5 mt-1 text-left">
                  <div>DENSITY INDEX: {density}%</div>
                  <div>DIAGNOSED: {density < 50 ? "Alopecia Vector" : "Healthy Follicles"}</div>
                  <div>ISSUES DETECTED:</div>
                  <div className="text-white pl-2">
                    {density < 40 ? "✓ Thin Hair / Bald Patches" : density < 65 ? "✓ Slight hairline recession" : "✓ No primary abnormalities"}
                  </div>
                </div>
              </div>

              <div className="text-left">
                <div className="text-white font-bold border-t border-amber-500/20 pt-1.5 mb-1.5">RECOMMENDATIONS:</div>
                <ul className="list-disc list-inside space-y-0.5 text-gray-300">
                  <li>Use iron/protein-rich diet</li>
                  <li>Reduce styling heat exposure</li>
                  {density < 50 && <li>Consult a professional dermatologist</li>}
                  <li>Audit scalp health in 30 days</li>
                </ul>
              </div>
            </motion.div>
          )}

          {/* Controls scan bar */}
          <div className="bg-[#070707]/95 border-t border-[#1c1917] p-4 text-center z-10 relative flex flex-col items-center gap-1.5">
            <div className="text-[9px] uppercase tracking-widest text-gray-500 font-mono">{scanStateText}</div>
            
            <div className="flex items-center gap-3">
              {isScanning && (
                <svg className="w-5 h-5 animate-spin text-amber-500" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              )}
              <span className="text-xl font-bold font-mono text-amber-400">{isScanning ? `${scanProgress}%` : showResults ? "REPORT READY" : "100% READY"}</span>
            </div>

            <div className="flex gap-2 w-full mt-1 justify-center">
              <button
                onClick={handleStartScan}
                disabled={isScanning}
                className={`px-4 py-1.5 rounded-full border text-[9px] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  isScanning 
                    ? "bg-amber-500/5 border-amber-500/10 text-amber-500/40 cursor-not-allowed" 
                    : "bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-black hover:shadow-[0_0_15px_rgba(217,119,6,0.3)]"
                }`}
              >
                {isScanning ? "Scanning..." : "RUN AI SCAN"}
              </button>
              {showResults && (
                <button
                  onClick={() => setShowResults(false)}
                  className="px-3 py-1.5 rounded-full border border-gray-700 bg-gray-900 text-gray-400 hover:text-white hover:border-gray-500 text-[9px] font-bold tracking-widest uppercase cursor-pointer"
                >
                  RESET SCAN
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Smartphone Screen Controls panel */}
        <div className="bg-[#070707] p-5 border-t border-[#1c1917] space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-gray-500 uppercase tracking-wider font-mono">
              <span>Follicle Density</span>
              <span className="text-white font-bold">{density}%</span>
            </div>
            <input
              type="range"
              min="15"
              max="95"
              value={density}
              onChange={(e) => setDensity(Number(e.target.value))}
              disabled={isScanning}
              className="w-full accent-amber-500 bg-[#1c1917] h-1.5 rounded-full outline-none cursor-pointer"
            />
          </div>

          <button
            onClick={() => setIsLaserActive(!isLaserActive)}
            className={`w-full py-2 rounded-lg border text-[9px] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
              isLaserActive
                ? "bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                : "bg-amber-950/10 border-amber-500/20 text-amber-400 hover:bg-amber-500/10 hover:border-amber-400"
            }`}
          >
            {isLaserActive ? "DISABLE LASER THERAPY" : "SIMULATE LASER THERAPY"}
          </button>
        </div>
      </div>

      {/* 3. RIGHT CARD: Hair Density Glassmorphic panel */}
      <motion.div 
        whileHover={{ y: -5 }}
        className="w-64 bg-[#0a0a0a]/90 border border-amber-500/10 rounded-2xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-md text-center flex flex-col items-center gap-4 relative group"
      >
        <div className="text-[10px] uppercase font-mono tracking-widest text-amber-500/60">[DENSITY ANALYZER]</div>

        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="16" fill="none" stroke="#141414" strokeWidth="2.5" />
            <motion.circle
              cx="18" cy="18" r="16" fill="none"
              stroke="#d97706"
              strokeWidth="2.5"
              strokeDasharray={`${density} ${100 - density}`}
              strokeDashoffset="0"
              transition={{ duration: 0.6 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v-7.5m-6 0h12m-12 0a3 3 0 013-3h6a3 3 0 013 3m-12 0V6a3 3 0 013-3h6a3 3 0 013 3v4.5" />
            </svg>
          </div>
        </div>

        <div>
          <div className="text-2xl font-bold font-mono text-amber-400">{follicleCount} /cm²</div>
          <div className="text-xs text-gray-400 mt-1">FOLLICLE DENSITY</div>
        </div>

        <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wide">
          {diagnosedStage}
        </div>
      </motion.div>

    </div>
  );
}

// 5. Custom Hover-glowing Dermal Feature Card
function FeatureCard({ feature, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-[#0b0b0b] border border-white/5 rounded-3xl p-8 hover:border-amber-500/40 transition-all duration-500 overflow-hidden group shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #f59e0b 1.2px, transparent 1.2px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 text-left">
        <div className="text-5xl mb-6 flex items-center justify-between">
          <span className="group-hover:scale-110 transition-transform duration-300 inline-block">{feature.icon}</span>
          <span className="text-[9px] font-mono text-amber-500/30 group-hover:text-amber-500/70 transition-colors duration-300">
            [DERMA_CORE_0{index + 1}]
          </span>
        </div>

        <h3 className="text-2xl font-bold font-mono tracking-wide text-white group-hover:text-amber-400 transition-colors duration-300 border-b border-white/5 pb-2">
          {feature.title}
        </h3>

        <p className="text-gray-400 mt-4 leading-7 group-hover:text-gray-300 transition-colors duration-300">
          {feature.description}
        </p>
      </div>

      <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-amber-500/0 group-hover:border-amber-500/50 transition-all duration-300" />
      <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-amber-500/0 group-hover:border-amber-500/50 transition-all duration-300" />
      <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-amber-500/0 group-hover:border-amber-500/50 transition-all duration-300" />
      <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-amber-500/0 group-hover:border-amber-500/50 transition-all duration-300" />
    </motion.div>
  );
}

// 6. Tech Chip Organic Styled Component
function TechChip({ tech, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.span
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="px-5 py-3 rounded-lg bg-[#080808] border border-amber-500/10 text-amber-400 font-mono text-sm hover:border-amber-500 hover:bg-amber-500/5 hover:shadow-[0_0_20px_rgba(245,158,11,0.1)] transition-all duration-300 flex items-center gap-2 cursor-default relative overflow-hidden group"
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isHovered ? "bg-amber-500 animate-ping" : "bg-amber-500/30"} transition-all duration-300`} />
      <span>{tech}</span>
    </motion.span>
  );
}

// 7. Interactive CNN Architecture Visualizer
function CNNArchitectureVisualizer() {
  const [hoveredLayer, setHoveredLayer] = useState(null);
  
  const layers = [
    { name: "Input Image", detail: "224x224 RGB image representing preprocessed user scalp scan.", shape: "[224, 224, 3]" },
    { name: "Conv2D + ReLU", detail: "Convolution filter mapping 32 feature outputs, extracting texture parameters.", shape: "[222, 222, 32]" },
    { name: "MaxPooling2D", detail: "Spatial downsampling matrix that compresses dimensions to half.", shape: "[111, 111, 32]" },
    { name: "Conv2D", detail: "64 filters scanning high-level follicle patterns and bald boundary pixels.", shape: "[109, 109, 64]" },
    { name: "MaxPooling2D", detail: "Compacts spatial coordinates to accelerate dense computing.", shape: "[54, 54, 64]" },
    { name: "Flatten", detail: "Collapses 3D multi-channel tensor matrices into a single 1D array.", shape: "[186,624]" },
    { name: "Dense (ReLU)", detail: "Fully connected deep hidden layers containing 128 active nodes.", shape: "[128]" },
    { name: "Dropout (0.5)", detail: "Randomly zero out activations to restrict model overfitting constraints.", shape: "[128]" },
    { name: "Softmax", detail: "Distributes predictions into probability outputs across severity classes.", shape: "[6] (Classes)" }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-10 flex flex-col items-center border-t border-amber-500/10">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold font-mono tracking-wide text-white">CNN Model Architecture</h3>
        <p className="text-gray-400 text-sm font-mono mt-2">Hover over blocks to audit tensors and weights.</p>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-2.5 w-full max-w-3xl px-4">
        {layers.map((layer, idx) => (
          <div key={idx} className="flex items-center">
            <motion.div
              onMouseEnter={() => setHoveredLayer(idx)}
              onMouseLeave={() => setHoveredLayer(null)}
              className={`px-3 py-2.5 rounded-lg border font-mono text-center cursor-help transition-all duration-300 relative ${
                hoveredLayer === idx
                  ? "border-amber-400 bg-amber-500/10 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)]"
                  : "border-white/10 bg-[#080808] text-gray-500"
              }`}
            >
              <div className="text-[11px] font-bold">{layer.name}</div>
              <div className="text-[9px] mt-0.5">{layer.shape}</div>

              <AnimatePresence>
                {hoveredLayer === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-1/2 bottom-full mb-3 -translate-x-1/2 w-48 bg-[#090909] border border-amber-500/40 p-3 rounded-lg text-left text-[10px] text-gray-300 shadow-2xl z-50 pointer-events-none"
                  >
                    <div className="font-bold text-amber-400 border-b border-amber-500/20 pb-1 mb-1">{layer.name}</div>
                    <p className="leading-relaxed font-mono">{layer.detail}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {idx < layers.length - 1 && (
              <svg className="w-4 h-6 text-amber-500/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// 8. Interactive Workflow Flowchart
function WorkflowFlowchart() {
  const stages = [
    { title: "Scalp Scan", desc: "User uploads image or captures camera feed", icon: "📸" },
    { title: "OpenCV Filters", desc: "Performs resizing, noise filtering & normalization", icon: "⚙️" },
    { title: "CNN Processing", desc: "Neural network maps follicle textures", icon: "🧠" },
    { title: "AI Prediction", desc: "Estimates density index & calculates severity stage", icon: "📊" },
    { title: "Diagnostics", desc: "Provides PDF reports and custom remedies", icon: "💡" }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-12 border-t border-amber-500/10">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold font-mono tracking-wide text-white">AI Processing Pipeline</h3>
        <p className="text-gray-400 text-sm font-mono mt-2">Dermal data preprocessing and inference routing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative px-4">
        {stages.map((stage, idx) => (
          <div key={idx} className="relative bg-[#070707] border border-white/5 p-4 rounded-xl flex flex-col items-center text-center group hover:border-amber-500/35 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-lg mb-3 border border-amber-500/20 group-hover:scale-110 transition-transform duration-300">
              {stage.icon}
            </div>
            <h4 className="text-xs font-mono font-bold text-white group-hover:text-amber-400 transition-colors duration-300">{stage.title}</h4>
            <p className="text-[10px] text-gray-500 mt-2 leading-relaxed font-mono">{stage.desc}</p>

            {idx < 4 && (
              <div className="hidden md:block absolute top-9 -right-3 w-6 h-[1px] bg-gradient-to-r from-amber-500/30 to-transparent z-20 pointer-events-none" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// 9. Classifier Lookout Table
function ClassifierGrid() {
  const classes = [
    { cond: "Normal Hair", out: "Healthy", icon: "✅", desc: "Dense strands, uniform distribution (>80 follicles/cm²), no localized thinning.", status: "SAFE" },
    { cond: "Mild Hair Fall", out: "Early Stage", icon: "⚠️", desc: "Slight crown visibility, receding hairline patterns at early Norwood thresholds.", status: "WARN" },
    { cond: "Moderate Hair Fall", out: "Medium Stage", icon: "⚠️", desc: "Pronounced hair volume thinning, density index dropping below 50 follicles/cm².", status: "WARN" },
    { cond: "Severe Hair Fall", out: "High Risk", icon: "🔴", desc: "Widespread scalp exposure, high risk of permanent hair loss vectors.", status: "CRITICAL" },
    { cond: "Bald Patch", out: "Detected", icon: "🔍", desc: "Localized circular patches containing zero follicle markers. Flagged for targeted care.", status: "CRITICAL" },
    { cond: "Dandruff", out: "Optional Option", icon: "❄️", desc: "Checks for flaking scales, scaling sebum levels and lipid balance factors.", status: "INFO" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-10 border-t border-amber-500/10">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold font-mono tracking-wide text-white">Supervised Classification Matrix</h3>
        <p className="text-gray-400 text-sm font-mono mt-2">Condition target labels detected by the CNN classifier.</p>
      </div>

      <div className="overflow-x-auto bg-[#070707] border border-white/5 rounded-xl mx-4">
        <table className="w-full text-left font-mono">
          <thead>
            <tr className="text-[9px] text-gray-500 border-b border-white/5">
              <th className="p-4">CONDITION CLASS</th>
              <th className="p-4">DIAGNOSTIC OUTPUT</th>
              <th className="p-4">INDICATOR DESCRIPTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {classes.map((cls, idx) => (
              <tr key={idx} className="text-xs hover:bg-white/1 duration-200">
                <td className="p-4 font-bold text-white">{cls.cond}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    cls.status === "SAFE" ? "bg-emerald-500/10 text-emerald-400" :
                    cls.status === "WARN" ? "bg-amber-500/10 text-amber-400" :
                    cls.status === "CRITICAL" ? "bg-red-500/10 text-red-400" :
                    "bg-cyan-500/10 text-cyan-400"
                  }`}>
                    {cls.icon} {cls.out}
                  </span>
                </td>
                <td className="p-4 text-gray-400 text-[10px] leading-relaxed pr-8">{cls.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 10. Future Roadmap (Storytelling Scroll Timeline)
function FutureRoadmap() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const plans = [
    { term: "PHASE 1", title: "Live Camera Analysis", desc: "Allows real-time video stream follicle density estimation.", accent: "from-amber-500 to-orange-500" },
    { term: "PHASE 1", title: "Daily Hair Growth Tracker", desc: "Builds a daily calendar logs system for hair follicle gains.", accent: "from-orange-500 to-amber-600" },
    { term: "PHASE 2", title: "AI Dermatologist Chatbot", desc: "Answers scalp health questions via a custom LLM model.", accent: "from-amber-600 to-yellow-500" },
    { term: "PHASE 2", title: "Targeted Medicine Suggestions", desc: "Recommends verified dermatological topical solutions.", accent: "from-yellow-500 to-amber-500" },
    { term: "PHASE 3", title: "Local Doctor Booking API", desc: "Connects users directly with certified clinics near them.", accent: "from-amber-500 to-orange-400" },
    { term: "PHASE 3", title: "Mobile App Companion", desc: "Releases native iOS/Android camera scanning applications.", accent: "from-orange-400 to-amber-600" }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-16 border-t border-amber-500/10 text-left" ref={containerRef}>
      <div className="text-center mb-16">
        <h3 className="text-3xl font-bold font-mono tracking-wide text-white text-center">Project Roadmap</h3>
        <p className="text-gray-400 text-sm font-mono mt-2">Planned feature additions and extensions mapped as a story timeline.</p>
      </div>

      <div className="relative">
        {/* Central timeline line */}
        <div className="absolute left-4 md:left-1/2 bottom-0 top-0 w-px bg-white/10 -translate-x-1/2" />
        <motion.div
          className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-amber-500 via-orange-500 to-yellow-500 -translate-x-1/2 origin-top rounded-full shadow-[0_0_12px_rgba(245,158,11,0.4)]"
          style={{ height: lineHeight }}
        />

        {/* Timeline Items */}
        <div className="space-y-16">
          {plans.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className={`relative w-full flex flex-col md:flex-row justify-between items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                {/* Empty space for alternating desktop layout */}
                <div className="hidden md:block w-5/12" />

                {/* Node dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-6 h-6 flex items-center justify-center z-20">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="w-4 h-4 rounded-full bg-black border-2 border-[#151515] flex items-center justify-center shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  </motion.div>
                </div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40, y: 15 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6 }}
                  className="w-full pl-12 md:pl-0 md:w-5/12"
                >
                  <div className="group relative bg-[#070707] border border-white/5 rounded-2xl p-6 hover:border-amber-500/30 transition-all duration-300 overflow-hidden">
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br ${item.accent}`} />
                    
                    <span className="inline-block px-3 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-mono tracking-widest text-amber-400 uppercase mb-4">
                      {item.term}
                    </span>

                    <h4 className="text-base font-bold font-mono text-white group-hover:text-amber-400 transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-gray-400 mt-2 text-xs leading-relaxed font-mono">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function HairDetection() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen bg-[#050505] overflow-hidden flex items-center justify-center text-white py-24">
        {/* Biological Falling Hairs Background Canvas */}
        <HairFallCanvas />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="w-[800px] h-[800px] rounded-full bg-amber-600/10 blur-[200px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-[11px] font-mono tracking-[4px] uppercase text-amber-400"
          >
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
            Project Case Study
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-8 text-6xl md:text-8xl font-black leading-none font-mono tracking-tighter"
          >
            <ClinicalText text="HAIRGUARD AI" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 max-w-2xl mx-auto text-lg leading-8 text-gray-400 font-mono"
          >
            Intelligent Hair Fall Detection
            <br />
            & Scalp Analysis using deep learning.
          </motion.p>

          {/* Interactive Smartphone Diagnosis Simulator */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mx-auto mt-16 w-full max-w-4xl"
          >
            <HairAnalyzerWidget />
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            className="mt-12 text-[10px] tracking-[4px] text-amber-500/40 font-mono"
          >
            ↓ SCROLL TO AUDIT
          </motion.div>
        </div>
      </section>

      {/* Problem with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="min-h-screen bg-[#050505] text-white flex items-center py-20 relative overflow-hidden border-t border-amber-500/10">
          <div className="absolute inset-0 opacity-[0.015] pointer-events-none"
               style={{
                 backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                 backgroundSize: "40px 40px"
               }}
          />
          <div className="max-w-6xl mx-auto px-8 w-full">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="uppercase tracking-[6px] text-amber-400 mb-6 font-mono text-sm"
            >
              [01] The Problem
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black leading-tight font-mono tracking-tight"
            >
              Hair loss goes
              <br />
              unnoticed until it's late.
            </motion.h2>

            <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
              <motion.div className="space-y-8 text-lg text-gray-400 max-w-xl font-mono leading-relaxed text-left">
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  Most people don't realize they're losing hair until significant thinning is visible.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  Visiting a dermatologist for early-stage concerns feels unnecessary or expensive. Early intervention is the key to prevention.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  viewport={{ once: true }}
                  className="text-white text-2xl font-bold font-mono border-l-2 border-amber-500 pl-4 mt-6"
                >
                  What if your phone could detect it early?
                </motion.p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.25, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex justify-center select-none"
              >
                <svg className="w-64 h-64 text-amber-500 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2v20M2 12h20M12 12m-4 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0" strokeDasharray="3 3" />
                </svg>
              </motion.div>
            </div>
          </div>
        </section>
      </ZoomSection>

      {/* Solution with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="min-h-screen bg-[#050505] text-white flex items-center overflow-hidden py-24 border-t border-amber-500/10 relative">
          <div className="max-w-7xl mx-auto px-8 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6 text-left"
              >
                <p className="uppercase tracking-[6px] text-amber-400 mb-2 font-mono text-sm">
                  [02] The Solution
                </p>

                <h2 className="text-5xl md:text-7xl font-black leading-none font-mono tracking-tight">
                  Snap.
                  <br />
                  Analyze.
                  <br />
                  Know Early.
                </h2>

                <p className="text-lg text-gray-400 leading-8 max-w-xl pt-4 font-mono">
                  HairGuard AI is an AI-powered web application that analyzes scalp and hair images uploaded by users. 
                  Using Convolutional Neural Networks (CNN), it classifies hair loss severity and provides personalized recommendations 
                  — making hair health monitoring accessible to everyone.
                </p>

                <div className="pt-4 space-y-3 font-mono text-xs text-amber-400">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>Interactive Norwood Scale staging classifiers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>AI-driven follicle mapping diagnostics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>Dermatological recommendations PDF generator</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex justify-center select-none"
              >
                <svg className="w-64 h-64 text-amber-500/25 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                  <path d="M4.5 16.5c-1.5 1.25-2.5 3-2.5 5h20c0-2-1-3.75-2.5-5m-15 0c1.25-2.5 4.5-4.5 7.5-4.5s6.25 2 7.5 4.5m-15 0c-.5-1-1-2.5-1-4.5a8.5 8.5 0 0 1 17 0c0 2-.5 3.5-1 4.5" />
                  <path d="M12 7.5v4.5" strokeWidth="1.5" />
                </svg>
              </motion.div>
            </div>
          </div>
        </section>
      </ZoomSection>

      {/* AI Pipeline & Models Visuals with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-16 px-6">
          <div className="max-w-6xl mx-auto">
            {/* AI Workflow flow */}
            <WorkflowFlowchart />

            {/* CNN architecture mapping */}
            <CNNArchitectureVisualizer />

            {/* Classification grid lookup table */}
            <ClassifierGrid />
          </div>
        </section>
      </ZoomSection>

      {/* Features with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-16 px-6 border-t border-amber-500/10">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-black text-center font-mono tracking-tight"
            >
              Key Features
            </motion.h2>

            <p className="text-center text-gray-400 mt-6 mb-20 text-lg font-mono">
              Bringing AI-powered diagnostics to everyday health.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} feature={feature} index={index} />
              ))}
            </div>
          </div>
        </section>
      </ZoomSection>

      {/* Future Roadmap with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-6 px-6">
          <div className="max-w-6xl mx-auto">
            <FutureRoadmap />
          </div>
        </section>
      </ZoomSection>

      {/* Tech Stack with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-24 px-8 border-t border-amber-500/10">
          <div className="max-w-6xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-black font-mono mb-12 uppercase tracking-wide animate-pulse"
            >
              Tech Stack & Skills
            </motion.h2>

            <div className="flex flex-wrap justify-center gap-4">
              {techStack.map((tech, index) => (
                <TechChip key={tech} tech={tech} index={index} />
              ))}
            </div>
          </div>
        </section>
      </ZoomSection>

      {/* Back to Home */}
      <section className="bg-[#050505] text-white py-20 px-8 text-center border-t border-white/5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-mono text-base transition group"
        >
          <span>←</span>
          <span className="group-hover:translate-x-[-4px] transition-transform duration-300">Back to System Command (Home)</span>
        </Link>
      </section>

      <Footer />
    </>
  );
}
