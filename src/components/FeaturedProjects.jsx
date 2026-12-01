import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { Github } from "./Icons";
import { projects, projectCategories } from "../data/portfolio";

import omegaCover from "../assets/omega-cover.png";
import cuimsCover from "../assets/cuims-cover.png";
import womenSafetyCover from "../assets/women-safety/cover.png";
import airQualityCover from "../assets/air-quality-cover.png";

const coverImages = {
  "omega-energy": omegaCover,
  "cuims-automation": cuimsCover,
  "women-safety": womenSafetyCover,
  "air-quality": airQualityCover,
};

export default function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All Projects") return true;
    return (
      project.filterCategory === activeFilter ||
      project.category === activeFilter
    );
  });

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 md:py-24 bg-white border-t border-[#e8eaed]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
              Featured Projects
            </span>
            <h2 className="mt-4 heading-section font-black text-[#202124]">
              Engineering ideas into real-world solutions.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
              From building digital products to automating software testing and
              developing embedded systems, I explore engineering through
              projects that solve practical problems.
            </p>
          </div>

          <div className="text-xs text-[#80868b] font-medium shrink-0">
            <span>
              Showing {filteredProjects.length} of {projects.length} Case Studies
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 sm:pb-8 border-b border-[#f1f3f4] mb-8 sm:mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#1a73e8] text-white shadow-xs"
                    : "bg-[#f8f9fa] text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124] border border-[#e8eaed]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Single-Row Showcase Grid on Desktop (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProjects.map((project, index) => {
            const cardCover = coverImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group bg-white border border-[#e8eaed] hover:border-[#bdc1c6] rounded-[22px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(60,64,67,0.08)]"
              >
                <Link to={project.path} className="block flex-1">
                  {/* Visual Media Header */}
                  <div className="relative aspect-[16/10] bg-[#f8f9fa] overflow-hidden border-b border-[#f1f3f4]">
                    {cardCover ? (
                      <img
                        src={cardCover}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#9aa0a6]">
                        <Layers size={32} />
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-block text-[10.5px] font-bold bg-white/95 backdrop-blur-sm text-[#202124] px-2.5 py-1 rounded-full shadow-xs border border-[#e8eaed]">
                        {project.subCategory
                          ? project.subCategory.split("|")[0].trim()
                          : project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5">
                    <h3 className="text-[15px] sm:text-base font-bold text-[#202124] tracking-tight group-hover:text-[#1a73e8] transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-[13px] text-[#5f6368] leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5 items-center">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10.5px] font-medium bg-[#f8f9fa] border border-[#e8eaed] text-[#3c4043] px-2 py-0.5 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-[10.5px] font-medium text-[#80868b] px-1">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>

                {/* Card Actions Bottom Strip */}
                <div className="px-4 sm:px-5 py-3 border-t border-[#f1f3f4] bg-[#fafafa] flex items-center justify-between gap-2">
                  <Link
                    to={project.path}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1a73e8] hover:text-[#1557b0] transition-colors group/btn py-1 whitespace-nowrap"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight
                      size={14}
                      className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                    />
                  </Link>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-[#1a73e8] bg-[#e8f0fe] hover:bg-[#d2e3fc] rounded-lg transition-colors"
                        aria-label={`Live Demo for ${project.title}`}
                        title="Live Demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-[#3c4043] hover:text-[#202124] bg-white hover:bg-[#f1f3f4] border border-[#e8eaed] rounded-lg transition-colors"
                        aria-label={`GitHub repository for ${project.title}`}
                        title="GitHub Repository"
                      >
                        <Github size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
