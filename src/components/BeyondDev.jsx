import { motion } from "framer-motion";
import { beyondDevelopment } from "../data/portfolio";
import { Code, ExternalLink, GitBranch, Terminal, Trophy } from "lucide-react";

export default function BeyondDev() {
  const cards = [
    {
      key: "leetcode",
      data: beyondDevelopment.leetcode,
      icon: Code,
      badge: "Algorithms & DS"
    },
    {
      key: "codechef",
      data: beyondDevelopment.codechef,
      icon: Trophy,
      badge: "Competitive Contests"
    },
    {
      key: "hackerrank",
      data: beyondDevelopment.hackerrank,
      icon: Terminal,
      badge: "Skill Badges"
    },
    {
      key: "github",
      data: beyondDevelopment.github,
      icon: GitBranch,
      badge: "Open Source"
    }
  ];

  return (
    <section id="beyond-development" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full">
            Problem Solving & Practice
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
            Beyond Development
          </h2>
          <p className="mt-3 text-base text-[#5f6368] leading-relaxed">
            Consistent problem-solving across competitive programming platforms, open-source exploration, and community engagement.
          </p>
        </div>

        {/* Profile & Practice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-white border border-[#e8eaed] rounded-[22px] p-6 sm:p-7 hover:border-[#dadce0] hover:shadow-[0_4px_16px_rgba(60,64,67,0.06)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
                      <IconComponent size={20} />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-2.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-[#202124] tracking-tight">
                    {item.data.name}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#5f6368] leading-relaxed">
                    {item.data.description}
                  </p>

                  {/* Focus Areas */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.data.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="text-xs font-medium bg-[#f8f9fa] border border-[#e8eaed] text-[#3c4043] px-2.5 py-1 rounded-md"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#f1f3f4] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#80868b]">
                    Configurable profile link
                  </span>
                  {item.data.link && (
                    <a
                      href={item.data.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a73e8] hover:text-[#1557b0] transition-colors"
                    >
                      <span>Visit Profile</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
