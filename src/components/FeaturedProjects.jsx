import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import womenSafetyCover from "../assets/women-safety/cover.png";
import cyberSecurityCover from "../assets/cyber-security/cover.png";
import hairDetectionCover from "../assets/hair-detection/cover.png";

const projects = [
  {
    title: "Women Safety App",
    description: "React Native app featuring one-tap SOS alerts, real-time risk level monitoring, Safe Zones, and offline data storage.",
    path: "/projects/women-safety",
    image: womenSafetyCover,
    accent: "purple",
    glow: "rgba(168, 85, 247, 0.15)", // Purple
  },
  {
    title: "Cyber Security",
    description: "ML-based system for real-time cyber threat detection. Achieved 85-95% accuracy using optimized machine learning models.",
    path: "/projects/cyber-security",
    image: cyberSecurityCover,
    accent: "emerald",
    glow: "rgba(16, 185, 129, 0.15)", // Emerald
  },
  {
    title: "Hair Detection AI",
    description: "AI-based system using image processing and OpenCV for analyzing hair density, classification, and predicting hair health.",
    path: "/projects/hair-detection",
    image: hairDetectionCover,
    accent: "amber",
    glow: "rgba(245, 158, 11, 0.15)", // Amber
  },
];

function Card({ project, index, progress, range, targetScale }) {
  const containerRef = useRef(null);

  // Parallax the image internally as you scroll past the card
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  
  // Scale down the card when the next card overlaps it
  const scale = useTransform(progress, range, [1, targetScale]);
  // Darken the card slightly when it's pushed back
  const opacity = useTransform(progress, range, [1, 0.5]);

  return (
    <div 
      ref={containerRef} 
      className="h-screen flex items-center justify-center sticky top-0 px-6 md:px-12"
    >
      <motion.div
        style={{ 
          scale,
          opacity,
          top: `calc(-5vh + ${index * 30}px)` 
        }}
        className="w-full max-w-6xl h-[600px] md:h-[700px] bg-[#0a0a0a] border border-white/10 rounded-[32px] md:rounded-[48px] overflow-hidden relative shadow-2xl origin-top flex flex-col lg:flex-row group"
      >
        {/* Glow Effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, ${project.glow}, transparent 70%)` }}
        />

        {/* Text Section */}
        <div className="flex-1 p-10 md:p-16 flex flex-col justify-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 uppercase tracking-[4px] text-sm font-semibold mb-4">
              Project 0{index + 1}
            </p>
            <h3 className="text-4xl md:text-6xl font-black mb-6 leading-[1.1]">
              {project.title}
            </h3>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-lg">
              {project.description}
            </p>

            <Link
              to={project.path}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-[17px] hover:bg-gray-200 hover:scale-105 transition-all duration-300"
            >
              View Case Study
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Image Section */}
        <div className="flex-1 relative overflow-hidden bg-[#111] h-1/2 lg:h-full border-l border-white/5">
          <motion.div
            style={{ scale: imageScale }}
            className="w-full h-full"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default function FeaturedProjects() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section
      id="projects"
      className="bg-[#050505] text-white pt-32 pb-12 relative"
    >
      {/* Sticky Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <p className="uppercase tracking-[6px] text-gray-500 text-sm font-bold mb-4">
            Selected Works
          </p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
            Featured Projects.
          </h2>
        </motion.div>
      </div>

      {/* Stacked Cards Container */}
      <div ref={containerRef} className="relative mt-24">
        {projects.map((project, index) => {
          // Calculate the target scale based on how many cards come after this one
          const targetScale = 1 - (projects.length - index) * 0.05;
          return (
            <Card
              key={index}
              index={index}
              project={project}
              progress={scrollYProgress}
              // The range indicates when this specific card should start shrinking
              range={[index * 0.33, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}