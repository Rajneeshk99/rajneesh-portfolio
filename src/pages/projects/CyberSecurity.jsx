import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const features = [
  {
    icon: "🔐",
    title: "Secure Authentication",
    description:
      "JWT-based user authentication, password encryption using bcrypt, role-based access control, and secure session management.",
  },
  {
    icon: "📊",
    title: "Security Dashboard",
    description:
      "Displays real-time threat metrics, active user sessions, integrity score, daily attack trends, and risk distribution.",
  },
  {
    icon: "🔔",
    title: "Real-Time Alerts",
    description:
      "Immediate alert warnings triggered for multiple failed logins, account lockouts, and unauthorized directory requests.",
  },
  {
    icon: "📝",
    title: "Detailed Activity Logs",
    description:
      "Comprehensive logs recording authentication history, password updates, system errors, and quarantined anomalies.",
  },
];

const techStack = [
  "React.js",
  "Tailwind CSS",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "JWT Auth",
  "bcrypt",
];

// 1. Hardware Accelerated Zoom Section Wrapper for Lag-Free Immersive Scroll Journey
function ZoomSection({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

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

// 2. Glitch Decrypt Text Component (Cyber Security Hacker Theme - Adaptive Resolve Speed based on length)
function CyberScrambleText({ text, delay = 0, className = "" }) {
  const [displayText, setDisplayText] = useState("");
  const [isTriggered, setIsTriggered] = useState(false);
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  const chars = "10$#@%&_?*/{}[]+=!^";

  const triggerScramble = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    let iterations = 0;
    // Scale speed relative to length so large paragraphs resolve in <0.8 seconds
    const speed = Math.max(1, text.length / 32);
    
    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iterations) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      
      iterations += speed;
      if (iterations >= text.length) {
        setDisplayText(text);
        clearInterval(intervalRef.current);
      }
    }, 25);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsTriggered(true);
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
    if (!isTriggered) return;
    
    let timer = setTimeout(() => {
      triggerScramble();
    }, delay);

    return () => {
      clearTimeout(timer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isTriggered, text, delay]);

  return (
    <span
      ref={containerRef}
      className={`cursor-default select-none ${className}`}
      onMouseEnter={triggerScramble}
    >
      {displayText || text}
    </span>
  );
}

// 3. Interactive Network Matrix / Node Connecting Canvas Background
function CyberGridCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null, targetX: null, targetY: null });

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

    // Initialize nodes
    const nodes = [];
    const rows = 7;
    const cols = 8;
    const spacingX = canvas.width / (cols + 1);
    const spacingY = canvas.height / (rows + 1);

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const baseX = spacingX * (c + 0.5);
        const baseY = spacingY * (r + 0.5);
        nodes.push({
          x: baseX,
          y: baseY,
          baseX,
          baseY,
          angle: Math.random() * Math.PI * 2,
          speed: 0.01 + Math.random() * 0.02,
          range: 15 + Math.random() * 20,
          radius: 1.2 + Math.random() * 1.5,
        });
      }
    }

    // Binary streams falling down
    const binaryDrops = [];
    const maxDrops = 14;

    const spawnDrop = () => {
      if (binaryDrops.length < maxDrops && Math.random() < 0.02) {
        binaryDrops.push({
          x: Math.random() * canvas.width,
          y: -30,
          speed: 1 + Math.random() * 2,
          chars: Array.from({ length: 5 + Math.floor(Math.random() * 8) }, () =>
            Math.random() > 0.5 ? "1" : "0"
          ),
          opacity: 0.08 + Math.random() * 0.18,
          fontSize: 9 + Math.floor(Math.random() * 4),
        });
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = null;
      mouseRef.current.targetY = null;
    };

    const parent = canvas.parentElement;
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mouseleave", handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;
      if (mouse.targetX !== null) {
        if (mouse.x === null) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.1;
          mouse.y += (mouse.targetY - mouse.y) * 0.1;
        }
      } else {
        mouse.x = null;
        mouse.y = null;
      }

      ctx.strokeStyle = "rgba(16, 185, 129, 0.02)";
      ctx.lineWidth = 0.5;

      nodes.forEach((node) => {
        node.angle += node.speed;
        node.x = node.baseX + Math.cos(node.angle) * node.range;
        node.y = node.baseY + Math.sin(node.angle) * node.range;

        let isGlow = false;
        if (mouse.x !== null) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            isGlow = true;
            const force = (130 - dist) / 130;
            node.x -= (dx / dist) * force * 10;
            node.y -= (dy / dist) * force * 10;
          }
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = isGlow ? "rgba(16, 185, 129, 0.5)" : "rgba(16, 185, 129, 0.12)";
        if (isGlow) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(16, 185, 129, 0.7)";
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      nodes.forEach((nodeA, idxA) => {
        nodes.slice(idxA + 1).forEach((nodeB) => {
          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 115) {
            const alpha = ((115 - dist) / 115) * 0.05;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.stroke();
          }
        });

        if (mouse.x !== null) {
          const dx = mouse.x - nodeA.x;
          const dy = mouse.y - nodeA.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const alpha = ((150 - dist) / 150) * 0.2;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
            ctx.lineWidth = 0.5;
          }
        }
      });

      spawnDrop();
      for (let i = binaryDrops.length - 1; i >= 0; i--) {
        const drop = binaryDrops[i];
        drop.y += drop.speed;

        ctx.font = `600 ${drop.fontSize}px monospace`;

        drop.chars.forEach((char, index) => {
          const charY = drop.y - index * (drop.fontSize + 2);
          if (charY > 0 && charY < canvas.height) {
            if (index === 0) {
              ctx.fillStyle = `rgba(52, 211, 153, ${drop.opacity * 2.5})`;
            } else {
              ctx.fillStyle = `rgba(16, 185, 129, ${drop.opacity})`;
            }
            ctx.fillText(char, drop.x, charY);
          }
        });

        if (drop.y - drop.chars.length * (drop.fontSize + 2) > canvas.height) {
          binaryDrops.splice(i, 1);
        }
      }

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

// 4. Interactive Cyber Security Operations Command Dashboard
function CyberDashboard() {
  const [isLocked, setIsLocked] = useState(true);
  const [integrity, setIntegrity] = useState(98);
  const [activeThreats, setActiveThreats] = useState([
    { id: 1, source: "185.190.140.2", target: "AUTH_GATEWAY", severity: "HIGH", type: "BRUTE_FORCE" },
    { id: 2, source: "92.22.105.4", target: "DB_CONNECTOR", severity: "MEDIUM", type: "SQL_INJECTION" },
    { id: 3, source: "203.44.89.12", target: "PORT_22", severity: "LOW", type: "SSH_SCAN" }
  ]);
  const [activeServices, setActiveServices] = useState({
    firewall: true,
    dnsShield: true,
    packetInspection: true,
  });
  const [scanPulse, setScanPulse] = useState(false);
  const [mitigatingId, setMitigatingId] = useState(null);

  // Dynamic values based on state
  useEffect(() => {
    let score = 100;
    if (!isLocked) score -= 30;
    if (!activeServices.firewall) score -= 25;
    if (!activeServices.dnsShield) score -= 15;
    if (!activeServices.packetInspection) score -= 15;
    
    score -= activeThreats.length * 6;
    setIntegrity(Math.max(12, score));
  }, [isLocked, activeServices, activeThreats]);

  // Periodically add threats if unlocked or services are disabled
  useEffect(() => {
    const timer = setInterval(() => {
      const chance = !isLocked ? 0.75 : 0.2;
      if (Math.random() < chance && activeThreats.length < 5) {
        const id = Date.now();
        const ips = ["192.168.1.105", "10.0.0.42", "45.89.201.3", "172.16.4.5"];
        const targets = ["NODE_ROOT", "SSL_ENGINE", "API_ROUTING", "PORT_80"];
        const severities = ["HIGH", "MEDIUM", "LOW"];
        const types = ["DDoS", "XSS_ATTACK", "PORT_SCAN", "MALWARE_SPIKE"];
        
        const newThreat = {
          id,
          source: ips[Math.floor(Math.random() * ips.length)],
          target: targets[Math.floor(Math.random() * targets.length)],
          severity: severities[Math.floor(Math.random() * severities.length)],
          type: types[Math.floor(Math.random() * types.length)],
        };
        setActiveThreats(prev => [...prev, newThreat]);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [isLocked, activeThreats]);

  const toggleLock = () => {
    setIsLocked(!isLocked);
    setScanPulse(true);
    setTimeout(() => setScanPulse(false), 1000);
    
    if (isLocked) {
      setTimeout(() => {
        setActiveThreats(prev => [
          ...prev,
          { id: Date.now() + 1, source: "5.188.10.22", target: "CORE_SYSTEM", severity: "CRITICAL", type: "INTRUSION_WARNING" }
        ]);
      }, 500);
    } else {
      setActiveThreats([]);
    }
  };

  const handleMitigate = (id) => {
    setMitigatingId(id);
    setTimeout(() => {
      setActiveThreats(prev => prev.filter(t => t.id !== id));
      setMitigatingId(null);
    }, 1200);
  };

  const toggleService = (key) => {
    setActiveServices(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={`w-full text-left bg-[#0a0a0a]/95 border ${isLocked ? "border-emerald-500/20" : "border-red-500/35"} rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.8)] text-xs font-mono text-gray-400 select-none relative group`}>
      {scanPulse && (
        <div className={`absolute inset-0 z-50 pointer-events-none border-2 ${isLocked ? "border-emerald-400" : "border-red-400"} rounded-2xl animate-pulse opacity-40`} />
      )}

      {/* Dashboard Top bar */}
      <div className="bg-[#121212] px-5 py-3.5 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40 animate-pulse" />
          <span className="text-[10px] tracking-widest font-black uppercase text-emerald-500/60">
            <CyberScrambleText text="SECURE_DASHBOARD v2.8 // SYSTEM_CORE" />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isLocked ? "bg-emerald-500 animate-ping" : "bg-red-500 animate-ping"}`} />
          <span className={`text-[10px] tracking-wider uppercase font-black ${isLocked ? "text-emerald-400" : "text-red-500"}`}>
            <CyberScrambleText text={isLocked ? "SYSTEM SECURED" : "BREACH DETECTED"} />
          </span>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid md:grid-cols-3 gap-5 p-5">
        
        {/* Module 1: Holographic Cyber Lock Core */}
        <div className="bg-[#050505] border border-white/5 rounded-xl p-4 flex flex-col justify-between items-center min-h-[220px] text-center relative group/core overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 group-hover/core:opacity-60 transition-opacity duration-300">
            <svg className={`w-36 h-36 ${isLocked ? "text-emerald-500" : "text-red-500"} transition-colors duration-500`} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="5 15" className="animate-[spin_40s_linear_infinite]" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="30 10" className="animate-[spin_18s_linear_infinite_reverse]" />
            </svg>
          </div>

          <div className="text-[9px] uppercase tracking-widest text-gray-500 relative z-10">
            <CyberScrambleText text="[MATRIX LOCK STATUS]" />
          </div>

          <button 
            onClick={toggleLock} 
            className="w-20 h-20 flex items-center justify-center relative cursor-pointer group/lock focus:outline-none"
          >
            <motion.div
              animate={isLocked ? { scale: [1, 1.03, 1] } : { scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: isLocked ? 3 : 0.8 }}
              className={`w-14 h-14 rounded-full flex items-center justify-center ${isLocked ? "bg-emerald-950/20 text-emerald-400 border border-emerald-500/30 group-hover/lock:shadow-[0_0_20px_rgba(16,185,129,0.3)]" : "bg-red-950/20 text-red-400 border border-red-500/40 group-hover/lock:shadow-[0_0_20px_rgba(239,68,68,0.3)]"} transition-all duration-300`}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                {isLocked ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h16.5a1.5 1.5 0 001.5-1.5v-9a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5v9a1.5 1.5 0 001.5 1.5z" />
                )}
              </svg>
            </motion.div>
          </button>

          <div className="relative z-10">
            <span className={`text-[11px] font-bold uppercase tracking-widest ${isLocked ? "text-emerald-400" : "text-red-500 animate-pulse"}`}>
              <CyberScrambleText text={isLocked ? "SHIELD_ENGAGED" : "SHIELD_BREACHED"} />
            </span>
            <div className="text-[8px] text-gray-500 mt-1 uppercase tracking-wider">
              <CyberScrambleText text="CLICK TO TOGGLE CORE STATE" />
            </div>
          </div>
        </div>

        {/* Module 2: Interactive SVG Traffic Waves & Globe */}
        <div className="bg-[#050505] border border-white/5 rounded-xl p-4 flex flex-col justify-between min-h-[220px] relative overflow-hidden group/waves">
          <div className="flex justify-between items-center">
            <span className="text-[9px] uppercase tracking-widest text-gray-500">
              <CyberScrambleText text="[TRAFFIC DYNAMICS]" />
            </span>
            <span className="text-[8px] text-emerald-400 font-mono">
              <CyberScrambleText text="REAL-TIME" />
            </span>
          </div>

          <div className="flex-1 w-full relative flex items-center justify-center my-2">
            <div className="w-20 h-20 border border-emerald-500/5 rounded-full absolute flex items-center justify-center">
              <svg className={`w-14 h-14 ${isLocked ? "text-emerald-500/10" : "text-red-500/10"} animate-[spin_15s_linear_infinite]`} viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                <path d="M 50 0 L 50 100 M 0 50 L 100 50 M 15 15 L 85 85 M 15 85 L 85 15" stroke="currentColor" strokeWidth="0.4" />
              </svg>
            </div>

            <svg className="w-full h-24 absolute overflow-visible" viewBox="0 0 150 60" preserveAspectRatio="none">
              <motion.path
                d="M 0 30 Q 30 10 75 30 T 150 30"
                fill="none"
                stroke={isLocked ? "#10b981" : "#ef4444"}
                strokeWidth={isLocked ? "0.8" : "1.8"}
                opacity={isLocked ? "0.4" : "0.8"}
                animate={{
                  d: isLocked 
                    ? [
                        "M 0 30 Q 30 22 75 30 T 150 30",
                        "M 0 30 Q 30 38 75 30 T 150 30",
                        "M 0 30 Q 30 22 75 30 T 150 30"
                      ]
                    : [
                        "M 0 30 Q 20 2 60 55 T 110 5 T 150 30",
                        "M 0 30 Q 20 58 60 5 T 110 55 T 150 30",
                        "M 0 30 Q 20 2 60 55 T 110 5 T 150 30"
                      ]
                }}
                transition={{ repeat: Infinity, duration: isLocked ? 2.5 : 1, ease: "linear" }}
              />
              <motion.path
                d="M 0 30 Q 40 45 75 30 T 150 30"
                fill="none"
                stroke={isLocked ? "#34d399" : "#f59e0b"}
                strokeWidth="0.6"
                opacity="0.3"
                animate={{
                  d: isLocked 
                    ? [
                        "M 0 30 Q 40 35 75 30 T 150 30",
                        "M 0 30 Q 40 25 75 30 T 150 30",
                        "M 0 30 Q 40 35 75 30 T 150 30"
                      ]
                    : [
                        "M 0 30 Q 30 48 70 8 T 120 52 T 150 30",
                        "M 0 30 Q 30 12 70 52 T 120 8 T 150 30",
                        "M 0 30 Q 30 48 70 8 T 120 52 T 150 30"
                      ]
                }}
                transition={{ repeat: Infinity, duration: isLocked ? 3.5 : 1.2, ease: "linear" }}
              />
            </svg>
          </div>

          <div className="flex justify-between items-center text-[8px] text-gray-500 mt-2">
            <span>
              <CyberScrambleText text={isLocked ? "ACTIVITY: STABLE" : "ACTIVITY: SPIKING"} />
            </span>
            <span>
              <CyberScrambleText text={isLocked ? "BANDWIDTH: 42 MB/S" : "BANDWIDTH: 184 MB/S"} />
            </span>
          </div>
        </div>

        {/* Module 3: Security Controls Switches & Metrics Gauge */}
        <div className="bg-[#050505] border border-white/5 rounded-xl p-4 flex flex-col justify-between min-h-[220px]">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-[9px] uppercase tracking-widest text-gray-500">
              <CyberScrambleText text="[CORE CONTROLS]" />
            </span>
            <span className="text-[10px] text-white font-bold">{integrity}%</span>
          </div>

          <div className="space-y-2.5 my-3">
            {Object.keys(activeServices).map((key) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400 capitalize">
                  <CyberScrambleText text={key.replace(/([A-Z])/g, ' $1')} />
                </span>
                <button
                  onClick={() => toggleService(key)}
                  className={`w-9 h-5 rounded-full p-0.5 border ${activeServices[key] ? "bg-emerald-950/30 border-emerald-500/40" : "bg-[#121212] border-white/10"} transition-all duration-300 cursor-pointer`}
                >
                  <motion.div
                    layout
                    className={`w-3.5 h-3.5 rounded-full ${activeServices[key] ? "bg-emerald-400 shadow-[0_0_8px_#10b981]" : "bg-gray-600"}`}
                    animate={{ x: activeServices[key] ? 16 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-white/5">
            <svg className="w-8 h-8" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#222" strokeWidth="3.5" />
              <motion.circle 
                cx="18" cy="18" r="15.915" fill="none" 
                stroke={isLocked ? "#10b981" : "#ef4444"} 
                strokeWidth="3.5" 
                strokeDasharray={`${integrity} ${100 - integrity}`} 
                strokeDashoffset="25"
                transition={{ duration: 0.5 }}
              />
            </svg>
            <div className="flex-1 leading-none text-left">
              <div className="text-[9px] font-bold text-white uppercase tracking-wider">
                <CyberScrambleText text="INTEGRITY RATIO" />
              </div>
              <div className="text-[8px] text-gray-500 uppercase tracking-widest mt-1">
                <CyberScrambleText text={integrity > 80 ? "SECURE_ZONE" : integrity > 50 ? "ELEVATED_RISK" : "CRITICAL_STATE"} />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Module 4: Recent Threats Ledger */}
      <div className="border-t border-white/5 bg-[#070707] p-5">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[9px] uppercase tracking-widest text-gray-500">
            <CyberScrambleText text="[ACTIVE SECURITY EVENTS LEDGER]" />
          </span>
          <span className="text-[8px] text-gray-500">
            <CyberScrambleText text="MITIGATE CORRUPT PACKETS TO ENHANCE INTEGRITY" />
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono">
            <thead>
              <tr className="text-[9px] text-gray-500 border-b border-white/5 pb-2">
                <th className="pb-2">
                  <CyberScrambleText text="SOURCE_IP" />
                </th>
                <th className="pb-2">
                  <CyberScrambleText text="VECTOR_TYPE" />
                </th>
                <th className="pb-2">
                  <CyberScrambleText text="RESOURCE_NODE" />
                </th>
                <th className="pb-2">
                  <CyberScrambleText text="SEVERITY" />
                </th>
                <th className="pb-2 text-right">
                  <CyberScrambleText text="ACTION" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence initial={false}>
                {activeThreats.length === 0 ? (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan="5" className="py-4 text-center text-emerald-500/50 text-[10px] uppercase font-bold tracking-widest font-mono">
                      🛡️ <CyberScrambleText text="All channels secure. Intrusion prevention verified." />
                    </td>
                  </motion.tr>
                ) : (
                  activeThreats.map((threat) => (
                    <motion.tr
                      key={threat.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.3 }}
                      className="text-[10px]"
                    >
                      <td className="py-2.5 font-bold text-gray-300">
                        <CyberScrambleText text={threat.source} />
                      </td>
                      <td className="py-2.5">
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                          threat.type.includes("FORCE") || threat.type.includes("DDoS") || threat.type.includes("WARNING")
                            ? "bg-red-500/10 text-red-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }`}>
                          <CyberScrambleText text={threat.type} />
                        </span>
                      </td>
                      <td className="py-2.5 text-gray-400">
                        <CyberScrambleText text={threat.target} />
                      </td>
                      <td className="py-2.5">
                        <span className={`font-black ${
                          threat.severity === "CRITICAL" || threat.severity === "HIGH"
                            ? "text-red-500 font-bold"
                            : threat.severity === "MEDIUM"
                            ? "text-yellow-500"
                            : "text-blue-400"
                        }`}>
                          <CyberScrambleText text={threat.severity} />
                        </span>
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          onClick={() => handleMitigate(threat.id)}
                          disabled={mitigatingId !== null}
                          className={`px-3 py-1 rounded border text-[9px] uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                            mitigatingId === threat.id
                              ? "bg-cyan-500/10 border-cyan-400 text-cyan-300"
                              : "bg-emerald-950/15 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-400 hover:text-white"
                          }`}
                        >
                          {mitigatingId === threat.id ? (
                            <span className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 border border-cyan-400 border-t-transparent rounded-full animate-spin inline-block" />
                              <CyberScrambleText text="MITIGATING" />
                            </span>
                          ) : (
                            <CyberScrambleText text="MITIGATE" />
                          )}
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// 5. Custom Hover-glowing Cybernetic Feature Card (Glitch on Title Hover)
function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="relative bg-[#0b0b0b] border border-white/5 rounded-3xl p-8 hover:border-emerald-500/40 transition-all duration-500 overflow-hidden group shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #10b981 1.2px, transparent 1.2px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 text-left">
        <div className="text-5xl mb-6 flex items-center justify-between">
          <span className="group-hover:scale-110 transition-transform duration-300 inline-block">{feature.icon}</span>
          <span className="text-[9px] font-mono text-emerald-500/30 group-hover:text-emerald-500/70 transition-colors duration-300">
            [SEC_CORE_0{index + 1}]
          </span>
        </div>

        <h3 className="text-2xl font-bold font-mono tracking-wide text-white group-hover:text-emerald-400 transition-colors duration-300 border-b border-white/5 pb-2">
          <CyberScrambleText text={feature.title} />
        </h3>

        <p className="text-gray-400 mt-4 leading-7 group-hover:text-gray-300 transition-colors duration-300">
          <CyberScrambleText text={feature.description} />
        </p>
      </div>

      <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-emerald-500/0 group-hover:border-emerald-500/50 transition-all duration-300" />
      <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-emerald-500/0 group-hover:border-emerald-500/50 transition-all duration-300" />
      <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-emerald-500/0 group-hover:border-emerald-500/50 transition-all duration-300" />
      <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-emerald-500/0 group-hover:border-emerald-500/50 transition-all duration-300" />
    </motion.div>
  );
}

// 6. Tech Chip Cybernetic Styled Component (Glitching command prompt on hover)
function TechChip({ tech, index }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="px-5 py-3 rounded-lg bg-[#080808] border border-emerald-500/10 text-emerald-400 font-mono text-sm hover:border-emerald-500 hover:bg-emerald-500/5 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all duration-300 flex items-center gap-2 cursor-default relative overflow-hidden group"
    >
      <span className="text-emerald-500 font-bold select-none">$</span>
      <CyberScrambleText text={tech} />
    </motion.span>
  );
}

// 7. Interactive Objectives Audit Console
function ObjectivesAudit() {
  const [checked, setChecked] = useState({});

  const objectives = [
    { id: 1, title: "Detect suspicious activities in real time", log: "Active websocket socket.io listeners established." },
    { id: 2, title: "Monitor login attempts and user actions", log: "Middleware hooks tracking login routes." },
    { id: 3, title: "Provide a security dashboard with analytics", log: "SVG monitors populated with active counts." },
    { id: 4, title: "Generate alerts for unusual behavior", log: "Signature match engine triggered." },
    { id: 5, title: "Maintain detailed security logs", log: "MongoDB collection indexing verified." },
    { id: 6, title: "Improve awareness of cybersecurity threats", log: "Interactive logs ledger integrated." },
  ];

  const handleAudit = (id) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 border-t border-emerald-500/10 text-left">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold font-mono tracking-wide text-white text-center">
          <CyberScrambleText text="System Objectives Audit" />
        </h3>
        <p className="text-gray-400 text-sm font-mono mt-2">
          <CyberScrambleText text="Audit objectives to run simulated security unit checks." />
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 px-4">
        {objectives.map((obj) => (
          <button
            key={obj.id}
            onClick={() => handleAudit(obj.id)}
            className={`p-4 rounded-xl border text-left font-mono transition-all duration-300 relative overflow-hidden group cursor-pointer focus:outline-none ${
              checked[obj.id]
                ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                : "border-white/5 bg-[#080808] text-gray-500 hover:border-emerald-500/25"
            }`}
          >
            <div className="flex items-start gap-3">
              <span className={`w-5 h-5 rounded border flex items-center justify-center text-xs mt-0.5 transition-colors ${
                checked[obj.id] ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "border-gray-700 bg-black"
              }`}>
                {checked[obj.id] ? "✓" : ""}
              </span>
              <div>
                <div className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                  <CyberScrambleText text={obj.title} />
                </div>
                {checked[obj.id] && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-[9px] text-emerald-500/70 mt-2 font-mono border-t border-emerald-500/10 pt-1.5"
                  >
                    STATUS: OK // <CyberScrambleText text={obj.log} />
                  </motion.div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// 8. Challenges & Security Engineering Console
function ChallengesConsole() {
  const [activeTab, setActiveTab] = useState("auth");

  const challenges = {
    auth: {
      title: "Secure Session Authentication",
      challenge: "Preventing session hijacking, brute-force dictionary attacks, and unauthorized route access.",
      solution: "Implemented bcrypt with 10 salt rounds for password encryption. Added JSON Web Tokens (JWT) inside HttpOnly cookies to restrict cross-site scripting (XSS) extraction. Enforced Rate Limiting to mitigate brute-force attempts."
    },
    analytics: {
      title: "Real-Time Log Visualization",
      challenge: "Rendering large volumes of security traffic logs and daily statistics without causing page render latency.",
      solution: "Engineered responsive SVG dashboards and capped MongoDB collections to keep database sizes consistent. Utilized React state caching to isolate render pipelines to individual chart views."
    },
    responsiveness: {
      title: "Cross-Platform Dashboard Layout",
      challenge: "Aligning complex security grids and interactive tables across mobile, tablet, and widescreen viewports.",
      solution: "Structured grid layouts using Tailwind CSS flex/grid grids with customized media breakpoints. Applied Framer Motion layouts to handle window resizing without layout shifts."
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 border-t border-emerald-500/10 text-left">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold font-mono tracking-wide text-white text-center">
          <CyberScrambleText text="Challenges & Security Engineering" />
        </h3>
        <p className="text-gray-400 text-sm font-mono mt-2">
          <CyberScrambleText text="Audit solutions to structural application challenges." />
        </p>
      </div>

      <div className="bg-[#080808] border border-emerald-500/20 rounded-xl overflow-hidden shadow-lg mx-4">
        {/* Terminal Tabs */}
        <div className="bg-[#121212] border-b border-emerald-500/10 px-4 flex gap-2">
          {Object.keys(challenges).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-4 font-mono text-[10px] uppercase font-bold border-b-2 tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === tab 
                  ? "border-emerald-500 text-emerald-400 bg-black/40" 
                  : "border-transparent text-gray-500 hover:text-gray-400"
              }`}
            >
              <CyberScrambleText text={tab} />
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-5 font-mono text-xs text-gray-400 space-y-4">
          <div>
            <div className="text-emerald-500/50 text-[9px] uppercase tracking-widest">
              <CyberScrambleText text="[TITLE]" />
            </div>
            <div className="text-white font-bold text-sm mt-1">
              <CyberScrambleText text={challenges[activeTab].title} />
            </div>
          </div>
          <div>
            <div className="text-emerald-500/50 text-[9px] uppercase tracking-widest">
              <CyberScrambleText text="[CHALLENGE VECTOR]" />
            </div>
            <p className="mt-1 leading-relaxed text-gray-300">
              <CyberScrambleText text={challenges[activeTab].challenge} />
            </p>
          </div>
          <div>
            <div className="text-emerald-500/50 text-[9px] uppercase tracking-widest">
              <CyberScrambleText text="[ENGINEERING SOLUTION]" />
            </div>
            <p className="mt-1 leading-relaxed text-emerald-400 border-l border-emerald-500/30 pl-3">
              <CyberScrambleText text={challenges[activeTab].solution} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 9. Threat Signature Directory
function ThreatSignaturesGrid() {
  const threats = [
    { name: "Brute Force Login", sig: "AUTH_BURST_ATTEMPTS", action: "Lock account, verify IP signature", risk: "CRITICAL" },
    { name: "Suspicious Location", sig: "GEOIP_SUBSTANTIAL_MISMATCH", action: "Require two-factor validation trigger", risk: "MEDIUM" },
    { name: "Multiple Failed Logins", sig: "THRESHOLD_LIMIT_EXCEEDED", action: "Throttle routing on port 443", risk: "HIGH" },
    { name: "Unauthorized Access", sig: "ACL_VIOLATION_ATTEMPT", action: "Block IP permanently, log token logs", risk: "CRITICAL" },
    { name: "Unusual User Activity", sig: "BEHAVIOR_ANOMALY_INDEX", action: "Flag session log for manual audit", risk: "LOW" },
    { name: "Phishing Indicators", sig: "URL_DOMAIN_MASK_DETECTED", action: "Filter inbound headers, trigger warnings", risk: "HIGH" }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-10 border-t border-emerald-500/10">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold font-mono tracking-wide text-white">
          <CyberScrambleText text="Threat Signature Directory" />
        </h3>
        <p className="text-gray-400 text-sm font-mono mt-2">
          <CyberScrambleText text="Lookup signatures monitored by the anomaly detection engine." />
        </p>
      </div>

      <div className="overflow-x-auto bg-[#070707] border border-white/5 rounded-xl mx-4">
        <table className="w-full text-left font-mono">
          <thead>
            <tr className="text-[9px] text-gray-500 border-b border-white/5">
              <th className="p-4">
                <CyberScrambleText text="THREAT VECTOR" />
              </th>
              <th className="p-4">
                <CyberScrambleText text="SIGNATURE CLASS" />
              </th>
              <th className="p-4">
                <CyberScrambleText text="MITIGATION HANDLER" />
              </th>
              <th className="p-4 text-right">
                <CyberScrambleText text="RISK" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {threats.map((thr, idx) => (
              <tr key={idx} className="text-xs hover:bg-white/1 duration-200">
                <td className="p-4 font-bold text-white">
                  <CyberScrambleText text={thr.name} />
                </td>
                <td className="p-4">
                  <span className="bg-[#111] px-2 py-0.5 rounded text-gray-400 text-[10px]">
                    <CyberScrambleText text={thr.sig} />
                  </span>
                </td>
                <td className="p-4 text-gray-400 text-[10px]">
                  <CyberScrambleText text={thr.action} />
                </td>
                <td className="p-4 text-right">
                  <span className={`font-black text-[10px] ${
                    thr.risk === "CRITICAL" ? "text-red-500 animate-pulse" :
                    thr.risk === "HIGH" ? "text-orange-500" :
                    thr.risk === "MEDIUM" ? "text-yellow-500" :
                    "text-blue-400"
                  }`}>
                    <CyberScrambleText text={thr.risk} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 10. Cyber Security Development Roadmap (Storytelling Scroll Timeline)
function CyberRoadmap() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const enhancements = [
    { phase: "PHASE 1", title: "AI-Based Threat Detection", desc: "Adaptive behavioral anomaly modeling.", accent: "from-emerald-500 to-teal-500" },
    { phase: "PHASE 1", title: "ML Risk Prediction", desc: "Machine learning forecasting of potential target nodes.", accent: "from-teal-500 to-cyan-500" },
    { phase: "PHASE 2", title: "Email & SMS Security Alerts", desc: "Instant out-of-band communication loops.", accent: "from-cyan-500 to-sky-500" },
    { phase: "PHASE 2", title: "Two-Factor Authentication", desc: "Secure multi-factor (2FA) credential setups.", accent: "from-sky-500 to-blue-500" },
    { phase: "PHASE 3", title: "Intrusion Detection System (IDS)", desc: "Deep packet hardware inspection hooks.", accent: "from-blue-500 to-indigo-500" },
    { phase: "PHASE 3", title: "Security Report Generation", desc: "Automated cryptographic auditing PDFs.", accent: "from-indigo-500 to-purple-500" }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-16 border-t border-emerald-500/10 text-left" ref={containerRef}>
      <div className="text-center mb-16">
        <h3 className="text-3xl font-bold font-mono tracking-wide text-white text-center">
          <CyberScrambleText text="Project Roadmap" />
        </h3>
        <p className="text-gray-400 text-sm font-mono mt-2">
          <CyberScrambleText text="Planned feature additions and extensions mapped as a story timeline." />
        </p>
      </div>

      <div className="relative">
        {/* Central timeline line */}
        <div className="absolute left-4 md:left-1/2 bottom-0 top-0 w-px bg-white/10 -translate-x-1/2" />
        <motion.div
          className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-emerald-500 via-teal-500 to-indigo-500 -translate-x-1/2 origin-top rounded-full shadow-[0_0_12px_rgba(16,185,129,0.4)]"
          style={{ height: lineHeight }}
        />

        {/* Timeline Items */}
        <div className="space-y-16">
          {enhancements.map((item, idx) => {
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
                    className="w-4 h-4 rounded-full bg-black border-2 border-[#151515] flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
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
                  <div className="group relative bg-[#070707] border border-white/5 rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300 overflow-hidden">
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br ${item.accent}`} />
                    
                    <span className="inline-block px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono tracking-widest text-emerald-400 uppercase mb-4">
                      <CyberScrambleText text={item.phase} />
                    </span>

                    <h4 className="text-base font-bold font-mono text-white group-hover:text-emerald-400 transition-colors">
                      <CyberScrambleText text={item.title} />
                    </h4>

                    <p className="text-gray-400 mt-2 text-xs leading-relaxed font-mono">
                      <CyberScrambleText text={item.desc} />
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

export default function CyberSecurity() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen bg-[#050505] overflow-hidden flex items-center justify-center text-white py-24">
        {/* Dynamic Network Node Canvas Background */}
        <CyberGridCanvas />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="w-[800px] h-[800px] rounded-full bg-emerald-600/10 blur-[200px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[11px] font-mono tracking-[4px] uppercase text-emerald-400"
          >
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <CyberScrambleText text="Project Case Study" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-8 text-6xl md:text-8xl font-black leading-none font-mono tracking-tighter"
          >
            <CyberScrambleText text="CYBER DETECTION SYSTEM" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 max-w-2xl mx-auto text-lg leading-8 text-gray-400 font-mono"
          >
            <CyberScrambleText text="Centralized activity monitoring" />
            <br />
            <CyberScrambleText text="& cyber threat identification platforms." />
          </motion.p>

          {/* Interactive Fully Functional Cyber Security Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mx-auto mt-16 w-full max-w-[850px]"
          >
            <CyberDashboard />
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            className="mt-12 text-[10px] tracking-[4px] text-emerald-500/40 font-mono"
          >
            <CyberScrambleText text="↓ SCROLL TO AUDIT" />
          </motion.div>
        </div>
      </section>

      {/* Problem with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="min-h-screen bg-[#050505] text-white flex items-center py-20 relative overflow-hidden border-t border-emerald-500/10">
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
              className="uppercase tracking-[6px] text-emerald-400 mb-6 font-mono text-sm"
            >
              <CyberScrambleText text="[01] The Problem" />
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black leading-tight font-mono tracking-tight"
            >
              <CyberScrambleText text="Threats evolve faster" />
              <br />
              <CyberScrambleText text="than humans can track." />
            </motion.h2>

            <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
              <motion.div className="space-y-8 text-lg text-gray-400 max-w-xl font-mono leading-relaxed text-left">
                <p>
                  <CyberScrambleText text="With the increasing number of cyber attacks such as phishing, brute-force login attempts, malware infections, and unauthorized access, individuals and organizations require tools that can detect suspicious activities before they cause significant damage." />
                </p>

                <p>
                  <CyberScrambleText text="This project aims to provide a centralized dashboard that monitors security events, analyzes threats, and alerts users about potential risks." />
                </p>

                <p className="text-white text-2xl font-bold font-mono border-l-2 border-emerald-500 pl-4 mt-6">
                  <CyberScrambleText text="Real-time visibility makes systems secure." />
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.25, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex justify-center select-none"
              >
                <svg className="w-64 h-64 text-emerald-500 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  <circle cx="12" cy="16" r="1.5" fill="currentColor" />
                </svg>
              </motion.div>
            </div>
          </div>
        </section>
      </ZoomSection>

      {/* Solution with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="min-h-screen bg-[#050505] text-white flex items-center overflow-hidden py-24 border-t border-emerald-500/10 relative">
          <div className="max-w-7xl mx-auto px-8 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6 text-left"
              >
                <p className="uppercase tracking-[6px] text-emerald-400 mb-2 font-mono text-sm">
                  <CyberScrambleText text="[02] The Solution" />
                </p>

                <h2 className="text-5xl md:text-7xl font-black leading-none font-mono tracking-tight">
                  <CyberScrambleText text="Centralized." />
                  <br />
                  <CyberScrambleText text="Monitored." />
                  <br />
                  <CyberScrambleText text="Always Protected." />
                </h2>

                <p className="text-lg text-gray-400 leading-8 max-w-xl pt-4 font-mono">
                  <CyberScrambleText text="The Cyber Security Threat Detection System is a web-based application designed to improve digital security by monitoring system activities and identifying potential cyber threats. The platform provides real-time insights into suspicious behavior, helping users detect and respond to security risks efficiently." />
                </p>

                <div className="pt-4 space-y-3 font-mono text-xs text-emerald-400">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    <span><CyberScrambleText text="Interactive threat monitoring dashboards" /></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    <span><CyberScrambleText text="Secure JWT session authentication models" /></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    <span><CyberScrambleText text="Comprehensive activity logging frameworks" /></span>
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
                <svg className="w-64 h-64 text-emerald-500/25 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 11l2 2 4-4" strokeWidth="1.2" />
                </svg>
              </motion.div>
            </div>
          </div>
        </section>
      </ZoomSection>

      {/* Cyber Diagnostics & Engineering Visuals with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-16 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Objectives Checklist Audit */}
            <ObjectivesAudit />

            {/* Challenges Console */}
            <ChallengesConsole />

            {/* Threat signature ledger table */}
            <ThreatSignaturesGrid />
          </div>
        </section>
      </ZoomSection>

      {/* Features with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-16 px-6 border-t border-emerald-500/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-black text-center font-mono tracking-tight">
              <CyberScrambleText text="Key Features" />
            </h2>

            <p className="text-center text-gray-400 mt-6 mb-20 text-lg font-mono">
              <CyberScrambleText text="Structured for deep security mapping and analysis." />
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} feature={feature} index={index} />
              ))}
            </div>
          </div>
        </section>
      </ZoomSection>

      {/* Enhancements Roadmap with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-6 px-6">
          <div className="max-w-6xl mx-auto">
            <CyberRoadmap />
          </div>
        </section>
      </ZoomSection>

      {/* Tech Stack with Zoom Tunnel Effect */}
      <ZoomSection>
        <section className="bg-[#050505] text-white py-24 px-8 border-t border-emerald-500/10">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-black font-mono mb-12 uppercase tracking-wide animate-pulse">
              <CyberScrambleText text="Tech Stack & Skills" />
            </h2>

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
          className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-mono text-base transition group"
        >
          <span>←</span>
          <span className="group-hover:translate-x-[-4px] transition-transform duration-300">
            <CyberScrambleText text="Back to System Command (Home)" />
          </span>
        </Link>
      </section>

      <Footer />
    </>
  );
}
