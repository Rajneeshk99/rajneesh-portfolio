import { motion } from "framer-motion";
import { highlights } from "../data/portfolio";
import { FolderGit2, Cpu, BrainCircuit, Users } from "lucide-react";

const icons = [FolderGit2, BrainCircuit, Cpu, Users];

export default function Highlights() {
  return (
    <section className="py-10 sm:py-12 bg-[#f8f9fa] border-y border-[#e8eaed]">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {highlights.map((item, index) => {
            const IconComponent = icons[index % icons.length];
            return (
              <motion.div
                key={item.title}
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
