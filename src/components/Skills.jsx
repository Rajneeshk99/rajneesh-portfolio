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
                >
                  {/* Category Name */}
                  <div className="sm:col-span-4">
                    <h3 className="text-sm sm:text-base font-bold text-[#202124] tracking-tight">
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
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
