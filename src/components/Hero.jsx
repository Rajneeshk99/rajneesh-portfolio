import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, GraduationCap } from "lucide-react";
import { Github, Linkedin, LeetCode, HackerRank, MailIcon } from "./Icons";
import { personalInfo, socialLinks } from "../data/portfolio";
import rajneeshPhoto from "../assets/Rajneesh.png";

export default function Hero() {
  return (
    <section
      id="home"
<<<<<<< HEAD
      className="relative flex items-center pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-20 lg:pb-8 lg:min-h-[min(100svh,840px)] bg-white overflow-hidden"
    >
      {/* Subtle Ambient Backdrop */}
      <div
        className="absolute top-1/2 -right-24 -translate-y-1/2 w-[300px] h-[300px] sm:w-[460px] sm:h-[440px] lg:w-[540px] lg:h-[500px] bg-gradient-to-tr from-[#dbeafe]/60 via-[#e0e7ff]/45 to-[#f3e8ff]/35 rounded-[80px] rotate-[-12deg] blur-2xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 left-1/4 w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] bg-blue-50/60 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="section-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Introduction & Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start min-w-0"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f1f3f4] border border-[#e8eaed] text-xs sm:text-[13px] font-medium text-[#3c4043] mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[#34a853] animate-pulse shrink-0" />
=======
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
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <span>{personalInfo.status}</span>
            </div>

            {/* Greeting & Headline */}
<<<<<<< HEAD
            <h1 className="text-[28px] sm:text-[42px] lg:text-[46px] xl:text-[52px] font-black text-[#202124] tracking-tight leading-[1.12]">
=======
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#202124] tracking-tight leading-[1.12]">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              Hi, I&apos;m{" "}
              <span className="text-[#1a73e8]">Rajneesh Kumar</span>
              <span className="text-[#202124]">.</span>
            </h1>

            {/* Subtitle */}
<<<<<<< HEAD
            <p className="mt-2.5 text-base sm:text-xl lg:text-[21px] font-bold text-[#202124] tracking-tight leading-snug">
=======
            <p className="mt-3 text-lg sm:text-[22px] font-bold text-[#202124] tracking-tight">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              {personalInfo.subtitle}
            </p>

            {/* Narrative summary */}
<<<<<<< HEAD
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#5f6368] leading-relaxed max-w-xl">
=======
            <p className="mt-3.5 text-sm sm:text-base text-[#5f6368] leading-relaxed max-w-xl">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              {personalInfo.summary}
            </p>

            {/* Location & University Tag Pills */}
<<<<<<< HEAD
            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 bg-[#f8f9fa] border border-[#e8eaed] px-3 py-1.5 rounded-full text-[#3c4043] font-medium">
                <MapPin size={14} className="text-[#1a73e8] shrink-0" />
                <span>{personalInfo.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#e8f0fe] border border-[#d2e3fc] px-3.5 py-1.5 rounded-full text-[#1a73e8] font-semibold">
                <GraduationCap size={15} className="shrink-0" />
                <span>Chandigarh University (CSE)</span>
=======
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 bg-[#f8f9fa] border border-[#e8eaed] px-3 py-1.5 rounded-full text-[#3c4043] font-medium shadow-2xs">
                <MapPin size={14} className="text-[#1a73e8]" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#e8f0fe] border border-[#d2e3fc] px-3.5 py-1.5 rounded-full text-[#1a73e8] font-semibold text-xs shadow-2xs">
                <GraduationCap size={15} />
                Chandigarh University (CSE)
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              </span>
            </div>

            {/* Action Buttons */}
<<<<<<< HEAD
            <div className="mt-6 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] active:scale-[0.99] text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow"
=======
            <div className="mt-7 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow"
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              >
                <span>View My Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={personalInfo.resumePath}
<<<<<<< HEAD
                download="Rajneesh_Kumar_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#f8f9fa] text-[#202124] border border-[#dadce0] hover:border-[#bdc1c6] text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap"
              >
                <Download size={15} className="text-[#5f6368] shrink-0" />
=======
                download
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#f8f9fa] text-[#202124] border border-[#dadce0] hover:border-[#bdc1c6] text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-xs"
              >
                <Download size={15} className="text-[#5f6368]" />
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                <span>Download Resume</span>
              </a>
            </div>

<<<<<<< HEAD
            {/* Social Connect Line */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
=======
            {/* Social Connect Line matching reference image icon square buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <span className="text-xs sm:text-[13px] font-medium text-[#5f6368] mr-1">
                Connect with me:
              </span>

<<<<<<< HEAD
=======
              {/* GitHub */}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
<<<<<<< HEAD
                className="w-11 h-11 rounded-[16px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={20} />
              </a>

=======
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={21} />
              </a>

              {/* LinkedIn */}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
<<<<<<< HEAD
                className="w-11 h-11 rounded-[16px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={20} />
              </a>

=======
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={21} />
              </a>

              {/* LeetCode */}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <a
                href={socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
<<<<<<< HEAD
                className="w-11 h-11 rounded-[16px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="LeetCode Profile"
                title="LeetCode"
              >
                <LeetCode size={21} />
              </a>

=======
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-[18px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="LeetCode Profile"
                title="LeetCode"
              >
                <LeetCode size={22} />
              </a>

              {/* HackerRank */}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              <a
                href={socialLinks.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
<<<<<<< HEAD
                className="w-11 h-11 rounded-[16px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="HackerRank Profile"
                title="HackerRank"
              >
                <HackerRank size={20} />
              </a>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  personalInfo.email
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-[16px] bg-white border border-[#e8f0fe] shadow-[0_4px_16px_rgba(200,215,250,0.45)] hover:shadow-[0_6px_20px_rgba(180,200,245,0.6)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                aria-label="Email Rajneesh Kumar"
                title="Send Email"
              >
                <MailIcon size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[330px] xl:max-w-[350px]">
              <div className="relative bg-white border border-[#dadce0] rounded-[26px] sm:rounded-[32px] p-3 sm:p-3.5 shadow-[0_12px_36px_rgba(60,64,67,0.08)] overflow-hidden">
                <div className="relative rounded-[18px] sm:rounded-[24px] overflow-hidden bg-white aspect-[4/4.1] flex items-center justify-center">
=======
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
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                  <img
                    src={rajneeshPhoto}
                    alt="Rajneesh Kumar"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
<<<<<<< HEAD

                <div className="mt-3 px-1.5 sm:px-2 py-0.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-[#202124] leading-tight">
                      {personalInfo.name}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-[#5f6368] mt-0.5">
                      Software Engineering Student
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#1a73e8] bg-[#e8f0fe] border border-[#d2e3fc] px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap shrink-0">
                    <span className="font-mono font-bold text-[10.5px]">&lt;/&gt;</span>
                    <span>B.Tech CSE</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
=======
                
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

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
        </div>
      </div>
    </section>
  );
}
