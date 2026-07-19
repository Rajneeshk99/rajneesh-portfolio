import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import phone from "../../assets/women-safety/Phone.png";

export default function Hero() {
  const containerRef = useRef(null);
  
  // Apple-style scroll parallax for the hero image
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const imageOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[120vh] bg-[#000] overflow-hidden flex flex-col items-center pt-32 md:pt-40 text-white"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] rounded-full bg-purple-900/10 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Apple-style ultra clean typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} // Apple ease curve
          style={{ scale: textScale }}
          className="flex flex-col items-center"
        >
          <h1 className="text-[60px] sm:text-[80px] md:text-[120px] font-semibold tracking-[-0.04em] leading-[1.05] text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
            Women Safety.
          </h1>
          <h2 className="text-[40px] sm:text-[50px] md:text-[70px] font-medium tracking-[-0.03em] leading-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500 mt-2">
            Security in your pocket.
          </h2>
          <p className="mt-8 max-w-2xl mx-auto text-xl md:text-2xl leading-relaxed text-gray-400 font-medium tracking-tight">
            A comprehensive SOS ecosystem designed with cutting-edge react-native architecture. Pro-level protection.
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 text-sm font-semibold tracking-[0.2em] text-gray-500 uppercase flex flex-col items-center gap-2"
        >
          <span>Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"
          />
        </motion.div>

        {/* Cinematic Device Presentation */}
        <motion.div
          style={{ y: imageY, opacity: imageOpacity }}
          className="relative mt-20 md:mt-32 w-full flex justify-center"
        >
          <motion.img
            src={phone}
            alt="Women Safety App Interface"
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-[90%] md:w-[700px] xl:w-[900px] object-contain drop-shadow-2xl select-none"
            draggable="false"
          />
        </motion.div>
      </div>
    </section>
  );
}