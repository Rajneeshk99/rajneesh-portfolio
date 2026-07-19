import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import phone from "../../assets/women-safety/Phone.png";

export default function Solution() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  
  const imageScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [150, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[120vh] bg-[#050505] text-white flex flex-col items-center justify-center overflow-hidden py-32"
    >
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-purple-900/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 z-10 flex flex-col items-center">
        
        {/* Apple-style ultra clean typography */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="text-center mb-20 max-w-4xl mx-auto"
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="uppercase tracking-[4px] text-purple-400 text-xs font-bold">
              The Architecture of Safety
            </span>
          </div>

          <h2 className="text-[50px] md:text-[80px] font-black leading-[1.05] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-8">
            One Tap.<br />
            Immediate Response.
          </h2>

          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Designed for critical moments. A single tap instantly shares your live coordinates, triggers local sirens, and alerts trusted contacts simultaneously.
          </p>
        </motion.div>

        {/* Cinematic Device Showcase with edge blending */}
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="relative w-full max-w-4xl flex justify-center perspective-[2000px]"
        >
          <div className="relative">
            {/* The Image with a radial mask to hide any harsh rectangular borders from the mockup */}
            <img
              src={phone}
              alt="Women Safety App SOS Interface"
              className="relative z-10 w-full max-w-[800px] object-contain drop-shadow-2xl"
              style={{
                WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 75%)",
                maskImage: "radial-gradient(circle at center, black 40%, transparent 75%)"
              }}
              draggable="false"
            />
            
            {/* Floating High-Tech UI Elements */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute top-[20%] -left-[10%] md:-left-[20%] z-20 bg-black/80 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 shadow-[0_0_30px_rgba(147,51,234,0.15)] flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-ping absolute" />
                <div className="w-3 h-3 rounded-full bg-red-500 relative" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">Status</p>
                <p className="text-sm text-white font-medium">SOS Initiated</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="absolute bottom-[30%] -right-[10%] md:-right-[20%] z-20 bg-black/80 backdrop-blur-xl border border-green-500/30 rounded-2xl p-4 shadow-[0_0_30px_rgba(16,185,129,0.1)] flex items-center gap-4"
            >
               <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                ✓
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">Network</p>
                <p className="text-sm text-white font-medium">Location Shared</p>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}