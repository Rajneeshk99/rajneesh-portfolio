import { useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";

const symbols = ["</>", "{ }", "=>", "&&", ";", "||", "()", "[]", "function", "return", "const", "let"];
const colors = ["#a855f7", "#10b981", "#3b82f6", "#f59e0b", "#94a3b8"]; 

export default function IntroScreen({ onEnter }) {
  const containerRef = useRef(null);
  const [isExiting, setIsExiting] = useState(false);
  const lastTimeRef = useRef(0);

  const handleMouseMove = (e) => {
    if (isExiting || !containerRef.current) return;
    
    // Throttle spawn rate to keep performance high
    const now = performance.now();
    if (now - lastTimeRef.current < 40) return;
    lastTimeRef.current = now;

    // Create the floating symbol
    const el = document.createElement("div");
    el.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.position = "absolute";
    el.style.left = `${e.clientX}px`;
    el.style.top = `${e.clientY}px`;
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.fontSize = `${Math.random() * 14 + 14}px`;
    el.style.fontWeight = "600";
    el.style.fontFamily = "monospace";
    el.style.pointerEvents = "none";
    el.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 60 - 30}deg)`;
    el.style.zIndex = "100";
    el.style.opacity = "0.8";
    el.style.textShadow = "0px 0px 10px currentColor";

    containerRef.current.appendChild(el);

    // Animate it dropping and fading
    gsap.to(el, {
      y: `+=${Math.random() * 200 + 150}`, 
      x: `+=${Math.random() * 100 - 50}`, 
      rotation: `+=${Math.random() * 180 - 90}`, 
      opacity: 0,
      duration: Math.random() * 1.5 + 1,
      ease: "power2.out",
      onComplete: () => el.remove()
    });
  };

  const handleClick = () => {
    if (isExiting) return;
    setIsExiting(true);
    // Allow the exit animation to play before unmounting
    setTimeout(onEnter, 1000);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? "-100%" : "0%" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-[#000] cursor-pointer overflow-hidden flex items-center justify-center"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 blur-[150px] pointer-events-none" />

      {/* Center text */}
      <motion.div
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="text-center relative z-10 pointer-events-none"
      >
        <motion.h1 
          animate={{ scale: [1, 1.05, 1], filter: ["blur(0px)", "blur(2px)", "blur(0px)"] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="text-4xl md:text-6xl font-black text-white tracking-widest mb-4"
        >
          INITIALIZING_
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            RAJNEESH
          </span>
        </motion.h1>
        
        <div className="flex items-center justify-center gap-2 text-purple-400 font-mono text-sm mt-8 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-purple-500" />
          Click anywhere to execute
        </div>
      </motion.div>

      {/* Cyber Grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: "perspective(500px) rotateX(60deg) scale(2)",
          transformOrigin: "bottom center",
        }}
      />
    </motion.div>
  );
}
