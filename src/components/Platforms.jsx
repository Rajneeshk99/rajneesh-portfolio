<<<<<<< HEAD
=======
// SECTION 2 — PLATFORMS I'VE WORKED WITH
// Continuous horizontal scrolling platform showcase with seamless looping and pause-on-hover.

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
import { TechIcon } from "./TechIcons";

const platformsList = [
  "GitHub",
  "LeetCode",
  "CodeChef",
  "HackerRank",
  "AutoCAD",
  "React",
  "React Native",
  "Vercel",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Postman",
  "VS Code",
  "Cypress",
  "OpenCV",
  "Python",
  "C++",
  "Java",
  "JavaScript",
  "Supabase",
  "Arduino",
  "ESP32",
  "Google Colab",
<<<<<<< HEAD
  "Google AI Studio",
];

export default function Platforms() {
  const marqueeItems = [...platformsList, ...platformsList];

  return (
    <section
      id="platforms"
      className="py-16 sm:py-20 md:py-24 bg-[#f8f9fa]/70 border-t border-[#e8eaed] overflow-hidden"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
            Developer Ecosystem
          </span>
          <h2 className="mt-4 heading-section font-black text-[#202124]">
            Platforms I&apos;ve Worked With
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
            Tools, platforms, and technologies that have supported my
            development journey.
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative rounded-[22px] sm:rounded-[28px] border border-[#dadce0] bg-white p-4 sm:p-6 overflow-hidden shadow-xs">
          {/* Edge Fade Masks */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-white via-white/85 to-transparent z-10 motion-reduce:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-white via-white/85 to-transparent z-10 motion-reduce:hidden"
            aria-hidden="true"
          />

          <div className="overflow-hidden py-1.5">
            <div className="animate-marquee flex items-center gap-2.5 sm:gap-3.5 motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center">
              {marqueeItems.map((platform, idx) => (
                <div
                  key={`${platform}-${idx}`}
                  className={`inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#f8f9fa] border border-[#e8eaed] hover:border-[#1a73e8] hover:bg-white text-xs sm:text-sm font-semibold text-[#202124] shrink-0 transition-all select-none group cursor-default ${
                    idx >= platformsList.length ? "motion-reduce:hidden" : ""
                  }`}
                >
                  <TechIcon
                    name={platform}
                    size={17}
=======
  "Google AI Studio"
];

export default function Platforms() {
  // Duplicated list creates a mathematically seamless marquee loop
  const marqueeItems = [...platformsList, ...platformsList];

  return (
    <section id="platforms" className="py-20 md:py-28 bg-white border-t border-[#e8eaed] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
            DEVELOPER ECOSYSTEM
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[40px] font-black text-[#202124] tracking-tight leading-[1.15]">
            Platforms I&apos;ve Worked With
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
            Tools, platforms, and technologies that have supported my development journey.
          </p>
        </div>

        {/* Marquee Container with Subtle Edge Fade Masks */}
        <div className="relative rounded-[28px] border border-[#dadce0] bg-[#fafafa]/50 p-5 sm:p-7 overflow-hidden shadow-xs">
          
          {/* Left Fade Mask */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#fafafa] via-[#fafafa]/80 to-transparent z-10"
            aria-hidden="true"
          />

          {/* Right Fade Mask */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#fafafa] via-[#fafafa]/80 to-transparent z-10"
            aria-hidden="true"
          />

          {/* Scrolling Marquee Track */}
          <div className="overflow-hidden py-2">
            <div className="animate-marquee flex items-center gap-3 sm:gap-4">
              {marqueeItems.map((platform, idx) => (
                <div
                  key={`${platform}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 sm:px-4.5 sm:py-2.5 rounded-full bg-white border border-[#dadce0] hover:border-[#1a73e8] shadow-xs text-xs sm:text-sm font-semibold text-[#202124] shrink-0 transition-all select-none group cursor-default"
                >
                  <TechIcon
                    name={platform}
                    size={18}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                    className="shrink-0 group-hover:scale-110 transition-transform"
                  />
                  <span>{platform}</span>
                </div>
              ))}
            </div>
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
