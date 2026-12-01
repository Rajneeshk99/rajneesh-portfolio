import { motion } from "framer-motion";
import { organizations } from "../data/portfolio";
import { Building2, Users } from "lucide-react";

export default function Organizations() {
  return (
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
          </p>
        </div>

        {/* Organizations Grid */}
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
                    {org.type}
                  </span>
                </div>

                <h3 className="font-bold text-base sm:text-lg text-[#202124] tracking-tight">
                  {org.name}
                </h3>

                <p className="mt-1 text-sm font-semibold text-[#1a73e8]">
                  {org.role}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-[#5f6368] leading-relaxed">
                  {org.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#f1f3f4] text-xs font-medium text-[#80868b]">
                Active participation: {org.period}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
