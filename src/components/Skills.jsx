import { useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { Code2, Smartphone, Cpu, Network, Users } from "lucide-react";

const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["C", "C++", "Java", "Python"],
    colSpan: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "Web & Mobile",
    icon: Smartphone,
    skills: ["HTML", "CSS", "React Native (Expo)"],
    colSpan: "col-span-1",
  },
  {
    title: "Technologies",
    icon: Cpu,
    skills: ["Machine Learning", "OpenCV", "IoT"],
    colSpan: "col-span-1",
  },
  {
    title: "Core Concepts",
    icon: Network,
    skills: ["Data Structures & Algorithms", "Cybersecurity Basics"],
    colSpan: "col-span-1",
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: ["Problem Solving", "Teamwork", "Leadership", "Time Management"],
    colSpan: "md:col-span-2 lg:col-span-1",
  },
];

function SkillCard({ group, index }) {
  const Icon = group.icon;
  const cardRef = useRef(null);

  // Mouse position values for the spotlight effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement
  const smoothX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Spotlight gradient template
  const background = useMotionTemplate`radial-gradient(400px circle at ${smoothX}px ${smoothY}px, rgba(147, 51, 234, 0.15), transparent 80%)`;
  const borderBackground = useMotionTemplate`radial-gradient(300px circle at ${smoothX}px ${smoothY}px, rgba(147, 51, 234, 0.5), transparent 80%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 60, scale: 0.9, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        delay: index * 0.1, 
        duration: 0.8, 
        type: "spring", 
        bounce: 0.3 
      }}
      className={`group relative rounded-3xl bg-[#080808] p-8 overflow-hidden ${group.colSpan}`}
    >
      {/* High-tech animated border that tracks the mouse */}
      <motion.div
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
        style={{
          background: borderBackground,
          padding: "1px", // Border thickness
        }}
      >
        <div className="w-full h-full bg-[#080808] rounded-3xl" />
      </motion.div>

      {/* Internal Spotlight Glow */}
      <motion.div
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background }}
      />

      {/* Futuristic Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          backgroundPosition: "center center"
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Floating Icon */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            repeat: Infinity,
            duration: 3 + index * 0.5,
            ease: "easeInOut",
          }}
          className="w-14 h-14 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-8 text-gray-500 group-hover:text-purple-400 group-hover:border-purple-500/40 group-hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all duration-500 relative overflow-hidden"
        >
          {/* Scanner line inside icon box */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent -translate-y-[100%] group-hover:animate-[scan_2s_ease-in-out_infinite]" />
          
          <Icon size={26} strokeWidth={1.5} className="relative z-10" />
        </motion.div>
        
        <h3 className="text-2xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400 group-hover:from-white group-hover:to-purple-200 transition-all duration-500 tracking-wide">
          {group.title}
        </h3>
        
        <div className="flex flex-wrap gap-3">
          {group.skills.map((skill, i) => (
            <motion.span
              key={skill}
              whileHover={{ scale: 1.05, y: -2 }}
              className="relative px-4 py-2 rounded-lg bg-[#111] border border-white/5 text-[14px] font-medium text-gray-400 cursor-default overflow-hidden group/pill"
            >
              <span className="relative z-10 group-hover/pill:text-white transition-colors duration-300">
                {skill}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/10 to-purple-600/0 translate-x-[-100%] group-hover/pill:translate-x-[100%] transition-transform duration-700 ease-out" />
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative bg-[#050505] text-white py-32 px-6 overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <p className="uppercase tracking-[4px] text-purple-300 text-xs font-bold">
              System Capabilities
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight">
            Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">Stack</span>
          </h2>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto font-light">
            A diverse set of technologies, tools, and methodologies I use to build robust and scalable digital architectures.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.title} group={group} index={index} />
          ))}
        </div>
        
      </div>
    </section>
  );
}