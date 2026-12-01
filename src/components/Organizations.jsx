import { motion } from "framer-motion";
import { organizations } from "../data/portfolio";
import { Building2, Users } from "lucide-react";

export default function Organizations() {
  return (
<<<<<<< HEAD
    <section
      id="organizations"
      className="py-16 sm:py-20 md:py-24 bg-white border-t border-[#e8eaed]"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
            Organizations &amp; Communities
          </span>
          <h2 className="mt-4 heading-section font-black text-[#202124]">
            Organizations and Communities
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
            Organizations and communities that have been part of my learning
            journey.
=======
    <section id="organizations" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full">
            Organizations & Communities
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
            Organizations and Communities
          </h2>
          <p className="mt-3 text-base text-[#5f6368] leading-relaxed">
            Organizations and communities that have been part of my learning journey.
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
          </p>
        </div>

        {/* Organizations Grid */}
<<<<<<< HEAD
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {organizations.map((org, index) => (
            <motion.div
              key={org.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="bg-white border border-[#e8eaed] rounded-[20px] sm:rounded-[22px] p-5 sm:p-7 hover:border-[#dadce0] hover:shadow-[0_6px_20px_rgba(60,64,67,0.06)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0">
                    {index === 0 ? (
                      <Building2 size={19} />
                    ) : (
                      <Users size={19} />
                    )}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5f6368] bg-[#f1f3f4] px-2.5 py-1 rounded-full">
=======
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {organizations.map((org, index) => (
            <motion.div
              key={org.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white border border-[#e8eaed] rounded-[22px] p-6 sm:p-7 hover:border-[#dadce0] hover:shadow-[0_4px_16px_rgba(60,64,67,0.06)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
                    {index === 0 ? <Building2 size={20} /> : <Users size={20} />}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5f6368] bg-[#f1f3f4] px-2.5 py-0.5 rounded-full">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                    {org.type}
                  </span>
                </div>

<<<<<<< HEAD
                <h3 className="font-bold text-base sm:text-lg text-[#202124] tracking-tight">
                  {org.name}
                </h3>

=======
                <h3 className="font-bold text-lg text-[#202124] tracking-tight">
                  {org.name}
                </h3>
                
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                <p className="mt-1 text-sm font-semibold text-[#1a73e8]">
                  {org.role}
                </p>

<<<<<<< HEAD
                <p className="mt-3 text-xs sm:text-sm text-[#5f6368] leading-relaxed">
=======
                <p className="mt-3 text-sm text-[#5f6368] leading-relaxed">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                  {org.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#f1f3f4] text-xs font-medium text-[#80868b]">
                Active participation: {org.period}
              </div>
            </motion.div>
          ))}
        </div>
<<<<<<< HEAD
=======

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
      </div>
    </section>
  );
}
