import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Map() {
  const [coords, setCoords] = useState({ lat: 30.7333, lng: 76.7794 });

  // Simulate live GPS fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setCoords((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.0005,
        lng: prev.lng + (Math.random() - 0.5) * 0.0005,
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#050505] text-white py-32 px-6 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <p className="uppercase tracking-[4px] text-purple-300 text-xs font-bold">
              Live GPS Telemetry
            </p>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            Real-Time Tracking.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Continuous, sub-meter accuracy location sharing during critical emergencies.
          </motion.p>
        </div>

        {/* High-Tech Radar Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotateX: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full h-[600px] md:h-[700px] rounded-[40px] border border-white/10 bg-[#080808] overflow-hidden shadow-2xl perspective-1000"
        >
          {/* Cybernetic Grid Background */}
          <div
            className="absolute inset-0 z-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(147, 51, 234, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(147, 51, 234, 0.3) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              backgroundPosition: "center center",
            }}
          />

          {/* Radar Sweep Effect */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -mt-[400px] -ml-[400px] rounded-full border border-purple-500/10 pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(147, 51, 234, 0.2) 60deg, transparent 60deg)",
            }}
          />

          {/* Central Target Reticle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {/* Pulsing Radar Rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.5, opacity: 0.8 }}
                animate={{ scale: 4, opacity: 0 }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  delay: i * 1,
                  ease: "easeOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-purple-500 rounded-full"
              />
            ))}

            {/* Core Beacon */}
            <div className="relative z-10 w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,1)] flex items-center justify-center">
              <div className="w-4 h-4 bg-purple-600 rounded-full animate-ping" />
            </div>
            
            {/* Crosshairs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-[1px] bg-purple-500/30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-[1px] bg-purple-500/30" />
          </div>

          {/* Trajectory Path SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              d="M 200 400 Q 300 350, 400 500 T 700 300"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="4"
              strokeDasharray="10 10"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(147, 51, 234, 0)" />
                <stop offset="100%" stopColor="rgba(147, 51, 234, 1)" />
              </linearGradient>
            </defs>
          </svg>

          {/* HUD OVERLAY - Glassmorphism Panels */}
          
          {/* Top Left Status */}
          <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md border border-purple-500/30 rounded-2xl p-5 w-64 shadow-[0_0_30px_rgba(147,51,234,0.1)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="font-bold text-red-500 tracking-wider text-sm uppercase">SOS ACTIVE</span>
            </div>
            <div className="space-y-2 font-mono text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">LAT:</span>
                <span className="text-purple-300">{coords.lat.toFixed(6)}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">LNG:</span>
                <span className="text-purple-300">{coords.lng.toFixed(6)}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">ALT:</span>
                <span className="text-purple-300">342m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">SPD:</span>
                <span className="text-purple-300">12 km/h</span>
              </div>
            </div>
          </div>

          {/* Bottom Right Contacts Notified */}
          <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-center gap-4">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center text-xs">👨‍👩‍👧</div>
              <div className="w-10 h-10 rounded-full border-2 border-black bg-purple-900 flex items-center justify-center text-xs">🚓</div>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold tracking-wider uppercase mb-1">Live Feed Shared</p>
              <p className="text-sm text-green-400 font-medium">3 Contacts Notified</p>
            </div>
          </div>

          {/* Signal Strength */}
          <div className="absolute top-6 right-6 flex items-end gap-1">
            <motion.div animate={{ height: ["10px", "14px", "10px"] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 bg-green-500 rounded-full" />
            <motion.div animate={{ height: ["14px", "18px", "14px"] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 bg-green-500 rounded-full" />
            <motion.div animate={{ height: ["18px", "24px", "18px"] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 bg-green-500 rounded-full" />
            <motion.div animate={{ height: ["24px", "32px", "24px"] }} transition={{ repeat: Infinity, duration: 1, delay: 0.6 }} className="w-1.5 bg-green-500 rounded-full" />
            <span className="ml-2 text-xs font-mono text-green-500">GPS FIX</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
