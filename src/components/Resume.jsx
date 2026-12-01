import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolio";
<<<<<<< HEAD
import { FileText, Download, ArrowRight } from "lucide-react";
=======
import { FileText, Download, CheckCircle2, ArrowRight } from "lucide-react";
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3

export default function Resume() {
  return (
    <section id="resume" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#f8f9fa] border border-[#dadce0] rounded-[32px] p-8 sm:p-14 shadow-[0_4px_24px_rgba(60,64,67,0.04)]"
        >
          <span className="w-14 h-14 rounded-2xl bg-[#e8f0fe] text-[#1a73e8] inline-flex items-center justify-center mb-6">
            <FileText size={28} />
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
            Curriculum Vitae / Resume
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5f6368] max-w-xl mx-auto leading-relaxed">
            Interested in my technical qualifications, project architecture experience, and academic record? Download my verified resume.
          </p>

          {/* Download & View Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={personalInfo.resumePath}
              download="Rajneesh_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#f1f3f4] text-[#202124] border border-[#dadce0] hover:border-[#bdc1c6] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors"
            >
              <span>View in Browser</span>
              <ArrowRight size={16} className="text-[#5f6368]" />
            </a>
          </div>

          {/* Helpful configuration note */}
          <p className="mt-6 text-xs text-[#80868b]">
            Note: Place your PDF file in <code className="bg-[#e8eaed] text-[#3c4043] px-1.5 py-0.5 rounded font-mono">public/resume.pdf</code> to enable direct downloading.
          </p>

        </motion.div>

      </div>
    </section>
  );
}
