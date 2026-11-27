import { motion } from "framer-motion";
import { experience } from "../data/portfolio";
import { Calendar, MapPin, Building2, Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
            MY JOURNEY
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[40px] font-black text-[#202124] tracking-tight leading-[1.15]">
            Experience & Leadership
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
            Experiences, responsibilities, and opportunities that have shaped my technical journey, leadership, and collaborative skills.
          </p>
        </div>

        {/* Clean Modern Vertical Timeline */}
        <div className="relative">
          
          {/* Subtle Vertical Timeline Track Line */}
          <div
            className="absolute left-4 sm:left-6 top-3 bottom-8 w-[2px] bg-[#e8eaed]"
            aria-hidden="true"
          />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experience.map((item, index) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative pl-12 sm:pl-16 group"
              >
                
                {/* Timeline Marker Dot */}
                <div
                  className="absolute left-4 sm:left-6 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#1a73e8] bg-white ring-4 ring-white group-hover:scale-125 group-hover:bg-[#1a73e8] transition-all duration-300 z-10"
                  aria-hidden="true"
                />

                {/* Experience Card */}
                <div className="bg-white border border-[#dadce0] rounded-[24px] p-6 sm:p-8 hover:border-[#bdc1c6] hover:shadow-[0_4px_20px_rgba(60,64,67,0.06)] transition-all duration-300">
                  
                  {/* Top Metadata Row: Category & Dates */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-bold text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5f6368] bg-[#f8f9fa] border border-[#e8eaed] px-3 py-1 rounded-full">
                      <Calendar size={13} className="text-[#80868b]" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#202124] tracking-tight leading-snug">
                    {item.role}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 mt-2 text-xs sm:text-sm text-[#5f6368]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#202124]">
                      <Building2 size={15} className="text-[#1a73e8]" />
                      {item.organization}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-[#80868b]">
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm sm:text-base text-[#3c4043] leading-relaxed">
                    {item.description}
                  </p>

                  {/* Key Highlights Tags */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[#f1f3f4]">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#80868b] mb-2.5">
                        Key Highlights & Capabilities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.highlights.map((hl) => (
                          <span
                            key={hl}
                            className="text-xs font-medium bg-[#f8f9fa] hover:bg-[#f1f3f4] text-[#3c4043] border border-[#e8eaed] px-3 py-1 rounded-lg transition-colors"
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
