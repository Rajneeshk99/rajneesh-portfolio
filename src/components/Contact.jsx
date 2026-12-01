<<<<<<< HEAD
import { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo, socialLinks } from "../data/portfolio";
import { Mail, ArrowUpRight, Download, Copy, Check } from "lucide-react";
import { Github, Linkedin } from "./Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 md:py-24 bg-[#f8f9fa] border-t border-[#e8eaed]"
    >
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
            Contact &amp; Opportunities
          </span>

          <h2 className="mt-4 heading-display font-black text-[#202124]">
            Let&apos;s Build Something Together.
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-[#5f6368] leading-relaxed">
            I&apos;m open to internships, collaborations, and opportunities to
            learn, contribute, and build meaningful software.
=======
import { motion } from "framer-motion";
import { personalInfo, socialLinks } from "../data/portfolio";
import { Mail, MapPin, Send, ArrowUpRight, Download, FileText } from "lucide-react";
import { Github, Linkedin } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#f8f9fa] border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full">
            Contact & Opportunities
          </span>

          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-[#202124] tracking-tight leading-tight">
            Let&apos;s Build Something Together.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5f6368] leading-relaxed">
            I&apos;m open to internships, collaborations, and opportunities to learn, contribute, and build meaningful software.
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
          </p>

          {/* Primary Email Card */}
          <motion.div
<<<<<<< HEAD
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="mt-8 sm:mt-10 p-5 sm:p-8 rounded-[22px] sm:rounded-[24px] bg-white border border-[#dadce0] shadow-[0_4px_20px_rgba(60,64,67,0.04)]"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="text-center md:text-left min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#80868b]">
                  Direct Email Contact
                </span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="mt-1.5 block text-sm sm:text-lg md:text-xl font-bold text-[#202124] hover:text-[#1a73e8] transition-colors font-mono break-all"
                >
                  {personalInfo.email}
                </a>
=======
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10 p-8 rounded-[24px] bg-white border border-[#dadce0] shadow-[0_4px_20px_rgba(60,64,67,0.04)]"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-[#80868b]">
                  Direct Email Contact
                </span>
                <p className="mt-1 text-lg sm:text-xl font-bold text-[#202124] font-mono">
                  {personalInfo.email}
                </p>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                <p className="text-xs text-[#5f6368] mt-1">
                  Responses typically within 24 hours.
                </p>
              </div>

<<<<<<< HEAD
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#f8f9fa] hover:bg-[#f1f3f4] text-[#202124] border border-[#dadce0] text-xs sm:text-sm font-semibold px-4 py-2.5 sm:py-3 rounded-full transition-colors cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-[#137333]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} className="text-[#5f6368]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    personalInfo.email
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-colors shadow-xs"
                >
                  <Mail size={15} />
                  <span>Send Email</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
=======
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm shrink-0"
              >
                <Mail size={16} />
                <span>Send Email</span>
                <ArrowUpRight size={15} />
              </a>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
            </div>
          </motion.div>

          {/* Social Profiles & Resume Grid */}
<<<<<<< HEAD
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
=======
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
<<<<<<< HEAD
              className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e8eaed] hover:border-[#dadce0] hover:shadow-sm transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 text-left min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0">
                  <Linkedin size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-[#202124] group-hover:text-[#1a73e8] transition-colors">
                    LinkedIn
                  </h3>
                  <p className="text-xs text-[#5f6368] truncate">
                    Connect professionally
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#80868b] group-hover:text-[#1a73e8] transition-colors shrink-0"
              />
=======
              className="p-5 rounded-2xl bg-white border border-[#e8eaed] hover:border-[#dadce0] hover:shadow-sm transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5 text-left">
                <span className="w-10 h-10 rounded-xl bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
                  <Linkedin size={20} />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-[#202124] group-hover:text-[#1a73e8] transition-colors">
                    LinkedIn
                  </h3>
                  <p className="text-xs text-[#5f6368]">Connect professionally</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-[#80868b] group-hover:text-[#1a73e8] transition-colors" />
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
            </a>

            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
<<<<<<< HEAD
              className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e8eaed] hover:border-[#dadce0] hover:shadow-sm transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 text-left min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#f1f3f4] text-[#202124] flex items-center justify-center shrink-0">
                  <Github size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-[#202124] group-hover:text-[#1a73e8] transition-colors">
                    GitHub
                  </h3>
                  <p className="text-xs text-[#5f6368] truncate">
                    Explore source code
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#80868b] group-hover:text-[#1a73e8] transition-colors shrink-0"
              />
=======
              className="p-5 rounded-2xl bg-white border border-[#e8eaed] hover:border-[#dadce0] hover:shadow-sm transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5 text-left">
                <span className="w-10 h-10 rounded-xl bg-[#f1f3f4] text-[#202124] flex items-center justify-center">
                  <Github size={20} />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-[#202124] group-hover:text-[#1a73e8] transition-colors">
                    GitHub
                  </h3>
                  <p className="text-xs text-[#5f6368]">Explore source code & repos</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-[#80868b] group-hover:text-[#1a73e8] transition-colors" />
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
            </a>

            <a
              href={personalInfo.resumePath}
              download="Rajneesh_Kumar_Resume.pdf"
<<<<<<< HEAD
              className="p-4 sm:p-5 rounded-2xl bg-[#e8f0fe] border border-[#d2e3fc] hover:bg-[#d2e3fc]/70 hover:shadow-sm transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 text-left min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#1a73e8] text-white flex items-center justify-center shadow-xs shrink-0">
                  <Download size={18} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-[#1a73e8] group-hover:text-[#1557b0] transition-colors">
                    Resume
                  </h3>
                  <p className="text-xs text-[#1a73e8]/80 truncate">
                    Download CV (PDF)
                  </p>
                </div>
              </div>
              <Download
                size={16}
                className="text-[#1a73e8] group-hover:translate-y-0.5 transition-transform shrink-0"
              />
            </a>
          </div>
        </div>
=======
              className="p-5 rounded-2xl bg-[#e8f0fe] border border-[#d2e3fc] hover:bg-[#d2e3fc] hover:shadow-sm transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5 text-left">
                <span className="w-10 h-10 rounded-xl bg-[#1a73e8] text-white flex items-center justify-center shadow-xs">
                  <Download size={18} />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-[#1a73e8] group-hover:text-[#1557b0] transition-colors">
                    Resume
                  </h3>
                  <p className="text-xs text-[#1a73e8]/80">Download verified CV</p>
                </div>
              </div>
              <Download size={16} className="text-[#1a73e8] group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>

        </div>

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
      </div>
    </section>
  );
}
