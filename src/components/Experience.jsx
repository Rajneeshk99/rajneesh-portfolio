import { motion } from "framer-motion";
import { experience } from "../data/portfolio";
import { Calendar, MapPin, Building2 } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 md:py-24 bg-[#f8f9fa]/70 border-t border-[#e8eaed]"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
            My Journey
          </span>
          <h2 className="mt-4 heading-section font-black text-[#202124]">
            Experience &amp; Leadership
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
            Experiences, responsibilities, and opportunities that have shaped my
            technical journey, leadership, and collaborative skills.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          <div
            className="absolute left-2 sm:left-5 top-3 bottom-8 w-[2px] bg-[#dadce0]"
            aria-hidden="true"
          />

          <div className="space-y-6 sm:space-y-8">
            {experience.map((item, index) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="relative pl-7 sm:pl-14 group"
              >
                {/* Timeline Marker Dot */}
                <div
                  className="absolute left-2 sm:left-5 top-6 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 border-[#1a73e8] bg-white ring-4 ring-[#f8f9fa] group-hover:scale-120 group-hover:bg-[#1a73e8] transition-all duration-300 z-10"
                  aria-hidden="true"
                />

                {/* Experience Card */}
                <div className="bg-white border border-[#e8eaed] rounded-[20px] sm:rounded-[24px] p-5 sm:p-7 hover:border-[#dadce0] hover:shadow-[0_6px_24px_rgba(60,64,67,0.06)] transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                    <span className="text-[11px] font-bold text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5f6368] bg-[#f8f9fa] border border-[#e8eaed] px-3 py-1 rounded-full">
                      <Calendar size={12} className="text-[#80868b] shrink-0" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#202124] tracking-tight leading-snug">
                    {item.role}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-xs sm:text-sm text-[#5f6368]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#202124]">
                      <Building2
                        size={14}
                        className="text-[#1a73e8] shrink-0"
                      />
                      <span>{item.organization}</span>
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-[#80868b]">
                        <MapPin size={13} className="shrink-0" />
                        <span>{item.location}</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-3.5 text-xs sm:text-[15px] text-[#3c4043] leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-[#f1f3f4]">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#80868b] mb-2.5">
                        Key Highlights &amp; Capabilities
                      </h4>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {item.highlights.map((hl) => (
                          <span
                            key={hl}
                            className="text-xs font-medium bg-[#f8f9fa] text-[#3c4043] border border-[#e8eaed] px-2.5 sm:px-3 py-1 rounded-lg"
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
