// SECTION 2 — PLATFORMS I'VE WORKED WITH
// Continuous horizontal scrolling platform showcase with seamless looping and pause-on-hover.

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
                    className="shrink-0 group-hover:scale-110 transition-transform"
                  />
                  <span>{platform}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
