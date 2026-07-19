import { useRef, useState, useEffect } from "react";
import profile from "../assets/Rajneesh.png";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

function Hero() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Dynamic spotlight background that follows mouse
  const background = useMotionTemplate`radial-gradient(800px circle at ${smoothX}px ${smoothY}px, rgba(147, 51, 234, 0.15), transparent 80%)`;

  // Letter animation variants for the name
  const letterVariants = {
    hidden: { opacity: 0, y: 50, filter: "blur(10px)", rotateX: -90 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      rotateX: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.8,
        type: "spring",
        damping: 12,
      },
    }),
  };

  const name = "RAJNEESH";

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#050505] text-white pt-20 overflow-hidden"
    >
      {/* Interactive Spotlight Background */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background }}
      />

      {/* Cybernetic Grid Background */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: "perspective(1000px) rotateX(60deg) translateY(-100px) scale(2.5)",
          transformOrigin: "top center",
        }}
      />
      {/* Grid fade out at top */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-0" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto h-[calc(100vh-64px)] px-6 md:px-12 flex items-center relative z-30">
        
        {/* Left Content */}
        <div className="max-w-2xl relative z-20">
          
          {/* Animated Skill Pills */}
          <div className="flex gap-3 flex-wrap">
            {["Software Engineer", "AI & ML Builder", "Mobile App Developer"].map((label, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05 }}
                className="group relative px-4 py-2 rounded-full overflow-hidden cursor-default"
              >
                <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-full group-hover:border-purple-500/50 transition-colors" />
                
                {/* Sweep animation inside pill on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent -translate-x-full group-hover:animate-[scan_1.5s_ease-in-out_infinite]" />
                
                <span className="relative z-10 text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Glitch / Staggered Name Reveal */}
          <h1 className="relative mt-8 text-[56px] sm:text-[72px] md:text-[92px] xl:text-[110px] leading-[0.85] font-black tracking-tight perspective-[1000px]">
            <div className="flex overflow-hidden pb-4">
              {name.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={letterVariants}
                  className="bg-gradient-to-b from-white via-white to-purple-400 bg-clip-text text-transparent inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <motion.span
              initial={{ opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
              transition={{ delay: 0.8, duration: 1, ease: "circOut" }}
              className="text-white block"
            >
              KUMAR
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-8 relative"
          >
            <div className="absolute -left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500 to-transparent" />
            <p className="text-lg sm:text-2xl leading-relaxed text-gray-400 max-w-xl font-light">
              Solving real-world problems through
              <br className="hidden sm:block" />
              <span className="text-white font-medium"> AI, machine learning</span> & <span className="text-white font-medium">scalable software</span>.
            </p>
          </motion.div>

          {/* Futuristic Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 mt-10"
          >
            <a
              href="#projects"
              className="group relative px-8 py-4 rounded-full overflow-hidden bg-purple-600 text-white font-semibold text-[17px] text-center isolate"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out -z-10 rounded-full" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore My Work
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </span>
            </a>

            <a
              href="#contact"
              className="group relative px-8 py-4 rounded-full overflow-hidden border border-white/20 text-white font-semibold text-[17px] text-center isolate hover:border-purple-500/50 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-purple-500/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out -z-10 rounded-full" />
              <span className="relative z-10">Get In Touch</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Original Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          delay: 0.5,
          ease: "easeOut"
        }}
        className="absolute right-0 top-12 z-10 hidden md:block"
      >
        <img
          src={profile}
          alt="Rajneesh Kumar"
          className="w-[380px] xl:w-[800px] object-contain select-none relative z-10"
          draggable="false"
        />
      </motion.div>

    </section>
  );
}

export default Hero;