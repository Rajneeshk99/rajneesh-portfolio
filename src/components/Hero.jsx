import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, GraduationCap } from "lucide-react";
import { Github, Linkedin, LeetCode, HackerRank, MailIcon } from "./Icons";
import { personalInfo, socialLinks } from "../data/portfolio";
import rajneeshPhoto from "../assets/Rajneesh.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-2rem)] flex items-center pt-24 pb-10 md:pt-28 md:pb-14 px-5 sm:px-8 bg-white overflow-hidden"
    >
      {/* Background Soft Organic Pastel Blobs matching the reference design */}
      <div className="absolute top-1/2 -right-16 -translate-y-1/2 w-[540px] h-[500px] bg-gradient-to-tr from-[#dbeafe]/70 via-[#e0e7ff]/60 to-[#f3e8ff]/40 rounded-[90px] rotate-[-14deg] blur-2xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[380px] h-[380px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -bottom-10 left-1/4 w-[300px] h-[300px] bg-indigo-50/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Introduction & Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status pill badge with green dot */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f1f3f4] border border-[#e8eaed] text-[13px] font-medium text-[#3c4043] mb-4 shadow-2xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#34a853] animate-pulse" />
              <span>{personalInfo.status}</span>
            </div>

            {/* Greeting & Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#202124] tracking-tight leading-[1.12]">
              Hi, I&apos;m{" "}
              <span className="text-[#1a73e8]">Rajneesh Kumar</span>
              <span className="text-[#202124]">.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-3 text-lg sm:text-[22px] font-bold text-[#202124] tracking-tight">
              {personalInfo.subtitle}
            </p>

            {/* Narrative summary */}
            <p className="mt-3.5 text-sm sm:text-base text-[#5f6368] leading-relaxed max-w-xl">
              {personalInfo.summary}
            </p>

            {/* Location & University Tag Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 bg-[#f8f9fa] border border-[#e8eaed] px-3 py-1.5 rounded-full text-[#3c4043] font-medium shadow-2xs">
                <MapPin size={14} className="text-[#1a73e8]" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#e8f0fe] border border-[#d2e3fc] px-3.5 py-1.5 rounded-full text-[#1a73e8] font-semibold text-xs shadow-2xs">
                <GraduationCap size={15} />
                Chandigarh University (CSE)
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow"
              >
                <span>View My Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={personalInfo.resumePath}
                download
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#f8f9fa] text-[#202124] border border-[#dadce0] hover:border-[#bdc1c6] text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-xs"
              >
                <Download size={15} className="text-[#5f6368]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Connect Line matching reference image icon square buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <span className="text-xs sm:text-[13px] font-medium text-[#5f6368] mr-1">
                Connect with me:
              </span>

              {/* GitHub */}
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={21} />
              </a>

              {/* LinkedIn */}
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={21} />
              </a>

              {/* LeetCode */}
              <a
                href={socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="LeetCode Profile"
                title="LeetCode"
              >
                <LeetCode size={22} />
              </a>

              {/* HackerRank */}
              <a
                href={socialLinks.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="HackerRank Profile"
                title="HackerRank"
              >
                <HackerRank size={22} />
              </a>

              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="Email"
                title="Send Email"
              >
                <MailIcon size={21} />
              </a>
            </div>

          </motion.div>

          {/* Right Column: Profile Card with Organic Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
              {/* Elevated Modern Card */}
              <div className="relative bg-white border border-[#dadce0] rounded-[36px] p-4 shadow-[0_12px_40px_rgba(60,64,67,0.08)] overflow-hidden">
                
                {/* Photo container */}
                <div className="relative rounded-[26px] overflow-hidden bg-white aspect-[4/4.5] flex items-center justify-center">
                  <img
                    src={rajneeshPhoto}
                    alt="Rajneesh Kumar"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
                
                {/* Bottom Information Row matching reference image */}
                <div className="mt-3.5 px-2 py-1 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#202124]">
                      Rajneesh Kumar
                    </h3>
                    <p className="text-xs text-[#5f6368]">
                      Software Engineering Student
                    </p>
                  </div>
                  
                  {/* Badge: </> B.Tech CSE */}
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a73e8] bg-[#e8f0fe] border border-[#d2e3fc] px-3 py-1.5 rounded-full whitespace-nowrap">
                    <span className="font-mono font-bold text-[11px]">&lt;/&gt;</span>
                    <span>B.Tech CSE</span>
                  </span>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
