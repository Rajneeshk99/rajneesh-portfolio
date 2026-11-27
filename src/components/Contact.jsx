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
          </p>

          {/* Primary Email Card */}
          <motion.div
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
                <p className="text-xs text-[#5f6368] mt-1">
                  Responses typically within 24 hours.
                </p>
              </div>

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm shrink-0"
              >
                <Mail size={16} />
                <span>Send Email</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>

          {/* Social Profiles & Resume Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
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
            </a>

            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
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
            </a>

            <a
              href={personalInfo.resumePath}
              download="Rajneesh_Kumar_Resume.pdf"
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

      </div>
    </section>
  );
}
