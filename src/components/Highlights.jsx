import { motion } from "framer-motion";
import { highlights } from "../data/portfolio";
import { FolderGit2, Cpu, BrainCircuit, Users } from "lucide-react";

const icons = [FolderGit2, Cpu, BrainCircuit, Users];

export default function Highlights() {
  return (
    <section className="py-12 bg-[#f8f9fa] border-y border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, index) => {
            const IconComponent = icons[index % icons.length];
            return (
              <motion.div
                key={item.title}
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
