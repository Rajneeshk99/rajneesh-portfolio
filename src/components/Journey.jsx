import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const journey = [
  {
    year: "2026 - Present",
    title: "Class Representative",
    description: "Acting as a communication bridge between faculty and students, coordinating academic activities, and demonstrating leadership and teamwork skills at Chandigarh University.",
    accent: "from-purple-500 to-indigo-500"
  },
  {
    year: "2024 - Present",
    title: "B.E. in Computer Science & Engineering",
    description: "Pursuing my Bachelor's degree at Chandigarh University, Mohali, Punjab.",
    accent: "from-indigo-500 to-blue-500"
  },
  {
    year: "2023",
    title: "Intermediate (12th)",
    description: "Completed higher secondary education at KV No. 1 Ambala Cantt, Haryana.",
    accent: "from-blue-500 to-emerald-500"
  },
  {
    year: "2021",
    title: "Matriculation (10th)",
    description: "Completed high school education at Army Public School, Ambala Cantt, Haryana.",
    accent: "from-emerald-500 to-amber-500"
  },
  {
    year: "Certifications",
    title: "Achievements & Workshops",
    description: "Selected in Phase-II Project Expo, attended Cloud Launch Workshop (UIE), and completed Foundation of AI and Machine Learning via Coursera.",
    accent: "from-amber-500 to-purple-500"
  },
];

function TimelineItem({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative w-full flex justify-between items-center mb-32 ${isEven ? 'flex-row-reverse' : ''}`}>
      
      {/* Empty space for alternating layout */}
      <div className="hidden md:block w-5/12" />

      {/* Center Timeline Node */}
      <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-8 h-8 flex items-center justify-center z-20">
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          viewport={{ once: true, margin: "-100px" }}
          className="w-full h-full rounded-full bg-black border-4 border-[#111] flex items-center justify-center shadow-[0_0_20px_rgba(147,51,234,0.3)]"
        >
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className={`w-3 h-3 rounded-full bg-gradient-to-r ${item.accent}`}
          />
        </motion.div>
      </div>

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -100 : 100, rotateY: isEven ? -15 : 15, scale: 0.9 }}
        whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        viewport={{ once: true, margin: "-100px" }}
        className="w-full pl-12 md:pl-0 md:w-5/12 perspective-[1000px]"
      >
        <div className={`group relative bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 hover:border-purple-500/30 transition-all duration-500 overflow-hidden ${isEven ? 'md:text-right' : 'md:text-left'}`}>
          {/* Glowing background gradient on hover */}
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-br ${item.accent}`} />
          
          <span className={`inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-r ${item.accent}`}>
            {item.year}
          </span>
          
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-purple-300 transition-colors duration-300">
            {item.title}
          </h3>
          
          <p className="text-gray-400 leading-relaxed">
            {item.description}
          </p>
        </div>
      </motion.div>

    </div>
  );
}

export default function Journey() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="bg-[#050505] text-white py-32 px-6 overflow-hidden relative">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={containerRef}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-32"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <p className="uppercase tracking-[4px] text-gray-400 text-xs font-bold">
              Timeline History
            </p>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
            My Journey.
          </h2>
        </motion.div>

        <div className="relative">
          {/* The Scroll-Drawing Line */}
          <div className="absolute left-0 md:left-1/2 bottom-0 top-0 w-px bg-white/10 -translate-x-1/2" />
          <motion.div 
            className="absolute left-0 md:left-1/2 top-0 w-[3px] bg-gradient-to-b from-purple-500 via-indigo-500 to-amber-500 -translate-x-1/2 origin-top rounded-full shadow-[0_0_15px_rgba(147,51,234,0.5)]"
            style={{ height: lineHeight }}
          />

          {/* Timeline Items */}
          <div className="py-20">
            {journey.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}