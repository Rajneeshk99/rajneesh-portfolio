<<<<<<< HEAD
import { skillsData } from "../data/portfolio";

export default function Skills() {
  const categories = Object.entries(skillsData);

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 md:py-24 bg-[#f8f9fa]/70 border-t border-[#e8eaed]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column: Heading & Description */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
              Core Capabilities
            </span>
            <h2 className="mt-4 heading-section font-black text-[#202124]">
              Technical Skills
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
              Languages, frameworks, databases, and developer tooling I use
              across academic and personal projects.
            </p>
          </div>

          {/* Right Column: Clean horizontal rows with subtle separators */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#e8eaed] border-t border-b border-[#e8eaed]">
              {categories.map(([category, items]) => (
                <div
                  key={category}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline transition-colors hover:bg-white/60 px-1 sm:px-2"
=======
// SECTION 1 — TECHNICAL SKILLS
// Minimalist, premium, text-based Technical Skills section matching design requirements.

const technicalSkillsData = [
  {
    category: "Programming Languages",
    skills: ["C", "C++", "Java", "Python", "JavaScript"]
  },
  {
    category: "Frontend Development",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"]
  },
  {
    category: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs", "Spring Boot"]
  },
  {
    category: "Databases",
    skills: ["MySQL", "MongoDB", "SQL", "Supabase"]
  },
  {
    category: "Testing & Automation",
    skills: ["Cypress", "Manual Testing", "End-to-End Testing", "API Testing", "Postman"]
  },
  {
    category: "Embedded Systems & IoT",
    skills: ["Arduino", "ESP32", "Embedded Systems", "Sensor Integration"]
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Vercel"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Two-Column Desktop Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          
          {/* LEFT COLUMN: Heading & Description */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
              CORE CAPABILITIES
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[40px] font-black text-[#202124] tracking-tight leading-[1.15]">
              Technical Skills
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
              Languages, frameworks, databases, and developer tooling I use across academic and personal projects.
            </p>
          </div>

          {/* RIGHT COLUMN: Clean horizontal rows with subtle separators */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#e8eaed] border-t border-b border-[#e8eaed]">
              {technicalSkillsData.map((row) => (
                <div
                  key={row.category}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline transition-colors hover:bg-[#fafafa]/80"
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                >
                  {/* Category Name */}
                  <div className="sm:col-span-4">
                    <h3 className="text-sm sm:text-base font-bold text-[#202124] tracking-tight">
<<<<<<< HEAD
                      {category}
                    </h3>
                  </div>

                  {/* Skill names as clean text with dot separators */}
                  <div className="sm:col-span-8">
                    <p className="text-sm sm:text-[15px] text-[#3c4043] leading-relaxed font-normal">
                      {items.map((skill, sIdx) => (
                        <span key={skill.name} className="inline-block">
                          <span className="hover:text-[#1a73e8] transition-colors">
                            {skill.name}
                          </span>
                          {sIdx < items.length - 1 && (
                            <span
                              className="text-[#9aa0a6] mx-2 select-none"
                              aria-hidden="true"
                            >
                              ·
                            </span>
=======
                      {row.category}
                    </h3>
                  </div>

                  {/* Skill names as simple text with subtle separators */}
                  <div className="sm:col-span-8">
                    <p className="text-sm sm:text-[15px] text-[#3c4043] leading-relaxed font-normal">
                      {row.skills.map((skill, sIdx) => (
                        <span key={skill} className="inline-block">
                          <span className="hover:text-[#1a73e8] transition-colors">
                            {skill}
                          </span>
                          {sIdx < row.skills.length - 1 && (
                            <span className="text-[#9aa0a6] mx-2 select-none">·</span>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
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
