import { motion } from "framer-motion";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Two-Column Layout matching reference image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
              Education
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5f6368] leading-relaxed">
              Academic background &amp; schooling
            </p>
          </div>

          {/* Right Column: Clean Stacked Education Cards */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-5">
            {education.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
                className="bg-white border border-[#dadce0] rounded-[18px] sm:rounded-[20px] p-6 sm:p-7 hover:border-[#bdc1c6] hover:shadow-[0_4px_16px_rgba(60,64,67,0.04)] transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6">
                  
                  {/* Left: School Name, Degree/Class, Location */}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#202124] tracking-tight">
                      {item.institution}
                    </h3>
                    <p className="text-sm text-[#3c4043] font-medium mt-1">
                      {item.degree}
                    </p>
                    <p className="text-xs text-[#80868b] mt-1">
                      {item.location}
                    </p>
                  </div>

                  {/* Right: Period & Academic Status / Score */}
                  <div className="text-left sm:text-right shrink-0 mt-2 sm:mt-0 font-mono text-xs">
                    <span className="text-[#5f6368] font-medium block">
                      {item.period}
                    </span>
                    {item.status && (
                      <span className="text-[#006699] text-[11.5px] font-medium mt-1 block">
                        {item.status}
                      </span>
                    )}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
