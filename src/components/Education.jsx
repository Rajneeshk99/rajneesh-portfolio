import { motion } from "framer-motion";
import { education } from "../data/portfolio";

export default function Education() {
  return (
<<<<<<< HEAD
    <section
      id="education"
      className="py-16 sm:py-20 md:py-24 bg-white border-t border-[#e8eaed]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
              Academic Record
            </span>
            <h2 className="mt-4 heading-section font-black text-[#202124]">
              Education
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5f6368] leading-relaxed">
=======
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
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              Academic background &amp; schooling
            </p>
          </div>

<<<<<<< HEAD
          {/* Right Column: Stacked Education Cards */}
          <div className="lg:col-span-8 space-y-4">
=======
          {/* Right Column: Clean Stacked Education Cards */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-5">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
            {education.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
<<<<<<< HEAD
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="bg-white border border-[#dadce0] rounded-[18px] sm:rounded-[20px] p-5 sm:p-6 hover:border-[#bdc1c6] hover:shadow-[0_4px_16px_rgba(60,64,67,0.05)] transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-6">
=======
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
                className="bg-white border border-[#dadce0] rounded-[18px] sm:rounded-[20px] p-6 sm:p-7 hover:border-[#bdc1c6] hover:shadow-[0_4px_16px_rgba(60,64,67,0.04)] transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6">
                  
                  {/* Left: School Name, Degree/Class, Location */}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#202124] tracking-tight">
                      {item.institution}
                    </h3>
<<<<<<< HEAD
                    <p className="text-xs sm:text-sm text-[#3c4043] font-medium mt-1">
=======
                    <p className="text-sm text-[#3c4043] font-medium mt-1">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                      {item.degree}
                    </p>
                    <p className="text-xs text-[#80868b] mt-1">
                      {item.location}
                    </p>
                  </div>

<<<<<<< HEAD
                  <div className="text-left sm:text-right shrink-0 font-mono text-xs pt-1 sm:pt-0">
=======
                  {/* Right: Period & Academic Status / Score */}
                  <div className="text-left sm:text-right shrink-0 mt-2 sm:mt-0 font-mono text-xs">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                    <span className="text-[#5f6368] font-medium block">
                      {item.period}
                    </span>
                    {item.status && (
<<<<<<< HEAD
                      <span className="text-[#1a73e8] text-[11.5px] font-semibold mt-1 block">
=======
                      <span className="text-[#006699] text-[11.5px] font-medium mt-1 block">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                        {item.status}
                      </span>
                    )}
                  </div>
<<<<<<< HEAD
=======

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                </div>
              </motion.div>
            ))}
          </div>
<<<<<<< HEAD
        </div>
=======

        </div>

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
      </div>
    </section>
  );
}
