import { motion } from "framer-motion";
import { highlights } from "../data/portfolio";
import { FolderGit2, Cpu, BrainCircuit, Users } from "lucide-react";

<<<<<<< HEAD
const icons = [FolderGit2, BrainCircuit, Cpu, Users];

export default function Highlights() {
  return (
    <section className="py-10 sm:py-12 bg-[#f8f9fa] border-y border-[#e8eaed]">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
=======
const icons = [FolderGit2, Cpu, BrainCircuit, Users];

export default function Highlights() {
  return (
    <section className="py-12 bg-[#f8f9fa] border-y border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
          {highlights.map((item, index) => {
            const IconComponent = icons[index % icons.length];
            return (
              <motion.div
                key={item.title}
<<<<<<< HEAD
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="bg-white border border-[#e8eaed] rounded-2xl p-5 hover:border-[#dadce0] hover:shadow-[0_4px_16px_rgba(60,64,67,0.06)] transition-all duration-200 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="w-9 h-9 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0">
                    <IconComponent size={18} />
                  </span>
                  <span className="text-[10.5px] font-semibold tracking-wider uppercase text-[#80868b] text-right">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-bold text-[15px] sm:text-base text-[#202124] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13.5px] text-[#5f6368] leading-relaxed">
                  {item.description}
                </p>
=======
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-white border border-[#e8eaed] rounded-2xl p-5 hover:border-[#dadce0] hover:shadow-[0_2px_8px_rgba(60,64,67,0.06)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
                      <IconComponent size={20} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-[#80868b]">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-base text-[#202124]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5f6368] leading-relaxed">
                    {item.description}
                  </p>
                </div>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
