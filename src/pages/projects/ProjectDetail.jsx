import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  ShieldAlert,
  Lightbulb,
  CheckCircle2,
  Cpu,
  Layers,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Code2,
  Wrench,
  CheckCheck
} from "lucide-react";
import { Github } from "../../components/Icons";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { projects } from "../../data/portfolio";

import omegaCover from "../../assets/omega-cover.png";
import cuimsCover from "../../assets/cuims-cover.png";
import womenSafetyCover from "../../assets/women-safety/cover.png";
import womenSafetyPhone from "../../assets/women-safety/phone.png";
import airQualityCover from "../../assets/air-quality-cover.png";

const coverMap = {
  "omega-energy": omegaCover,
  "cuims-automation": cuimsCover,
  "women-safety": womenSafetyCover,
  "women-safety-system": womenSafetyCover,
  "air-quality": airQualityCover,
  "air-quality-monitoring": airQualityCover,
};

// Architecture chain definitions for high-level diagram
const architecturePipelines = {
  "omega-energy": [
    { title: "User / Client", subtitle: "Mobile & Desktop Viewport" },
    { title: "Frontend UI", subtitle: "React.js & Tailwind CSS" },
    { title: "Product Catalog", subtitle: "Nutritional Specs & Flavors" },
    { title: "Cart State", subtitle: "Client-side React Context" },
    { title: "Checkout Pipeline", subtitle: "Address & Order Validation" },
    { title: "Authentication", subtitle: "Supabase Session Mgmt" },
    { title: "Cloud Edge", subtitle: "Vercel Global CDN" },
  ],
  "cuims-automation": [
    { title: "Test Scripts", subtitle: "JavaScript & Mocha Specs" },
    { title: "Cypress Runner", subtitle: "Deterministic Test Engine" },
    { title: "Headless Browser", subtitle: "Chromium / Electron Instance" },
    { title: "Student Portal", subtitle: "CUIMS Web Interface" },
    { title: "DOM Assertions", subtitle: "Chai & HTTP Status Checks" },
    { title: "Test Results", subtitle: "Sanitized Test Logs & Reports" },
  ],
  "women-safety": [
    { title: "SOS Trigger", subtitle: "Hardware Button Interrupt" },
    { title: "Microcontroller", subtitle: "Embedded Firmware Core" },
    { title: "GPS Acquisition", subtitle: "NMEA Latitude / Longitude" },
    { title: "GSM Modem", subtitle: "Cellular AT Command Dispatch" },
    { title: "Emergency Contacts", subtitle: "Direct SMS + Google Maps Link" },
  ],
  "air-quality": [
    { title: "Gas Sensors", subtitle: "MQ-2, MQ-7, MQ-135 Array" },
    { title: "ESP32 WROOM", subtitle: "Multi-channel ADC Sampling" },
    { title: "Data Processing", subtitle: "Logarithmic Calibration to PPM" },
    { title: "I2C OLED Display", subtitle: "0.96\" Real-Time Visual Readout" },
    { title: "Threshold Alerts", subtitle: "Audible & Visual Safety Logic" },
  ]
};

export default function ProjectDetail({ project: propProject }) {
  const { projectId } = useParams();

  // Find project by prop or route param
  const project = propProject || projects.find(
    (p) => p.id === projectId || p.path === `/projects/${projectId}`
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-between">
        <Navbar />
        <div className="max-w-xl mx-auto py-36 px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ea4335] bg-[#fce8e6] px-3.5 py-1 rounded-full">
            404 NOT FOUND
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-[#202124]">Project Not Found</h1>
          <p className="mt-3 text-sm text-[#5f6368]">
            The requested engineering case study could not be located.
          </p>
          <div className="mt-6">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#1a73e8] hover:bg-[#1557b0] px-5 py-2.5 rounded-full transition-colors"
            >
              <ArrowLeft size={16} /> Return to Projects
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const lookupId = project.id.includes("women")
    ? "women-safety"
    : project.id.includes("air")
    ? "air-quality"
    : project.id;

  const coverImage = coverMap[project.id] || coverMap[lookupId];
  const relatedProjects = projects.filter(
    (p) => p.id !== project.id && p.featured
  );
  const pipeline = architecturePipelines[lookupId] || [];

  return (
    <div className="min-h-screen bg-white text-[#202124]">
      <Navbar />

      <main className="pt-28 pb-24 md:pt-36 md:pb-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          
          {/* Breadcrumb / Back button */}
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#5f6368] hover:text-[#1a73e8] transition-colors mb-8 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Projects</span>
          </Link>

          {/* Header Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
                {project.category}
              </span>
              {project.subCategory && (
                <span className="text-xs text-[#5f6368] font-medium bg-[#f1f3f4] px-3 py-1 rounded-full">
                  {project.subCategory}
                </span>
              )}
              {project.role && (
                <span className="text-xs text-[#80868b] font-medium bg-[#f8f9fa] border border-[#e8eaed] px-3 py-1 rounded-full">
                  Role: {project.role}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-[#202124] tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5f6368] leading-relaxed">
              {project.shortDescription}
            </p>

            {/* Quick Action Links Bar */}
            <div className="mt-6 pt-5 border-t border-[#f1f3f4] flex flex-wrap items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#202124] bg-[#f8f9fa] hover:bg-[#f1f3f4] border border-[#dadce0] px-4 py-2.5 rounded-full transition-colors shadow-xs"
                >
                  <Github size={16} />
                  <span>GitHub Repository</span>
                  <ExternalLink size={13} className="text-[#80868b]" />
                </a>
              )}
              {project.liveDemo ? (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-[#1a73e8] hover:bg-[#1557b0] px-5 py-2.5 rounded-full transition-colors shadow-sm"
                >
                  <span>Live Website Demo</span>
                  <ExternalLink size={13} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#80868b] bg-[#f8f9fa] border border-[#e8eaed] px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#34a853]"></span> Verified Engineering Implementation
                </span>
              )}
            </div>
          </motion.div>

          {/* Project Cover / Visual Showcase */}
          {coverImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-10 rounded-[28px] overflow-hidden border border-[#dadce0] bg-white shadow-[0_4px_24px_rgba(60,64,67,0.06)] aspect-[16/9] group relative"
            >
              <img
                src={coverImage}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
              />
            </motion.div>
          )}

          {/* Detailed Content Flow */}
          <div className="mt-14 space-y-12">
            
            {/* 1. Project Overview */}
            <section className="p-7 sm:p-8 rounded-[24px] bg-[#f8f9fa] border border-[#dadce0]">
              <div className="flex items-center gap-2 text-[#1a73e8] font-bold text-xs uppercase tracking-wider mb-2">
                <Sparkles size={16} />
                <span>Executive Summary</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#202124]">Project Overview</h2>
              <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
                {project.overview || project.shortDescription}
              </p>
            </section>

            {/* 2 & 3. Problem Statement & Motivation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-7 rounded-[24px] bg-white border border-[#e8eaed] shadow-xs">
                <div className="flex items-center gap-2 text-[#ea4335] font-bold text-xs uppercase tracking-wider mb-2">
                  <ShieldAlert size={16} />
                  <span>The Problem</span>
                </div>
                <h3 className="text-lg font-bold text-[#202124]">Problem Statement</h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#5f6368] leading-relaxed">
                  {project.problemStatement || project.problem}
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-[24px] bg-white border border-[#e8eaed] shadow-xs">
                <div className="flex items-center gap-2 text-[#fbbc04] font-bold text-xs uppercase tracking-wider mb-2">
                  <Lightbulb size={16} />
                  <span>Project Objectives</span>
                </div>
                <h3 className="text-lg font-bold text-[#202124]">Motivation & Goal</h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#5f6368] leading-relaxed">
                  {project.motivation || "To engineer an accessible, resilient technological solution for critical situations."}
                </p>
              </div>
            </div>

            {/* 4. Solution */}
            <section className="p-7 sm:p-8 rounded-[24px] bg-white border border-[#e8eaed] shadow-xs">
              <div className="flex items-center gap-2 text-[#34a853] font-bold text-xs uppercase tracking-wider mb-2">
                <CheckCircle2 size={16} />
                <span>The Solution</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#202124]">Engineering Solution</h2>
              <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
                {project.solution}
              </p>
            </section>

            {/* 5. Interactive System Architecture & Workflow Diagram */}
            <section className="p-7 sm:p-8 rounded-[24px] bg-[#f8f9fa] border border-[#dadce0]">
              <div className="flex items-center gap-2 text-[#1a73e8] font-bold text-xs uppercase tracking-wider mb-2">
                <Layers size={16} />
                <span>System Architecture</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#202124]">
                Architecture & Data Flow
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#5f6368]">
                Visualizing the real-world operational execution pipeline from trigger to verified completion.
              </p>

              {/* High-Level Horizontal Flow Nodes */}
              {pipeline.length > 0 && (
                <div className="mt-6 p-4 sm:p-6 bg-white rounded-2xl border border-[#e8eaed] overflow-x-auto">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-max pb-2">
                    {pipeline.map((node, idx) => (
                      <div key={idx} className="flex items-center gap-2 sm:gap-3">
                        <div className="bg-[#f8f9fa] hover:bg-[#e8f0fe] border border-[#dadce0] rounded-xl px-3.5 py-2.5 text-center transition-colors">
                          <span className="block text-xs font-bold text-[#202124]">
                            {node.title}
                          </span>
                          <span className="block text-[10.5px] text-[#5f6368] mt-0.5">
                            {node.subtitle}
                          </span>
                        </div>
                        {idx < pipeline.length - 1 && (
                          <span className="text-[#1a73e8] font-bold text-sm select-none">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step-by-Step Architectural Pipeline */}
              {(project.architectureSteps || project.architecture) && (
                <div className="mt-6 space-y-3">
                  {(project.architectureSteps || project.architecture).map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#e8eaed]"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#1a73e8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-[#202124]">{item.step}</h4>
                        <p className="text-xs sm:text-sm text-[#5f6368] mt-1 leading-relaxed">
                          {item.detail || item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 6. Key Features */}
            {project.keyFeatures && (
              <section className="p-7 sm:p-8 rounded-[24px] bg-white border border-[#e8eaed] shadow-xs">
                <div className="flex items-center gap-2 text-[#1a73e8] font-bold text-xs uppercase tracking-wider mb-2">
                  <Cpu size={16} />
                  <span>Capabilities</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#202124] mb-4">
                  Key Features & Technical Highlights
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {project.keyFeatures.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f8f9fa] border border-[#e8eaed]">
                      <CheckCheck size={16} className="text-[#1a73e8] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#3c4043] leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 7. Technologies Used */}
            <section className="p-6 sm:p-7 rounded-[24px] bg-white border border-[#e8eaed] shadow-xs">
              <div className="flex items-center gap-2 text-[#5f6368] font-bold text-xs uppercase tracking-wider mb-2">
                <Code2 size={16} />
                <span>Tooling & Environment</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#202124] mb-3">
                Technologies & Hardware/Software Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium bg-[#f8f9fa] text-[#202124] border border-[#dadce0] px-3.5 py-1.5 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* 8. Implementation Details */}
            {project.implementation && (
              <section className="p-7 sm:p-8 rounded-[24px] bg-[#f8f9fa] border border-[#dadce0]">
                <div className="flex items-center gap-2 text-[#5f6368] font-bold text-xs uppercase tracking-wider mb-2">
                  <Wrench size={16} />
                  <span>Engineering Workflow</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#202124]">Implementation Methodology</h2>
                <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
                  {project.implementation}
                </p>
              </section>
            )}



            {/* 10. Engineering Challenges & Overcoming Them */}
            {project.challenges && (
              <section className="p-7 sm:p-8 rounded-[24px] bg-white border border-[#e8eaed] shadow-xs">
                <div className="flex items-center gap-2 text-[#ea8600] font-bold text-xs uppercase tracking-wider mb-2">
                  <AlertTriangle size={16} />
                  <span>Technical Problem-Solving</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#202124] mb-4">
                  Challenges Encountered & Solutions
                </h2>
                <div className="space-y-4">
                  {project.challenges.map((c, i) => (
                    <div key={i} className="p-4 sm:p-5 rounded-xl bg-[#f8f9fa] border border-[#e8eaed]">
                      <h4 className="text-sm font-bold text-[#202124]">
                        Challenge: {c.challenge}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#5f6368] mt-2 leading-relaxed">
                        <strong className="text-[#34a853] font-bold">Solution: </strong>
                        {c.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 11. Verified Results */}
            <section className="p-6 sm:p-7 rounded-[24px] bg-[#f8f9fa] border border-[#dadce0]">
              <div className="flex items-center gap-2 text-[#34a853] font-bold text-xs uppercase tracking-wider mb-2">
                <CheckCircle2 size={16} />
                <span>Verified Outcomes</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#202124] mb-2">
                Project Results & Verification
              </h2>
              <p className="text-xs sm:text-sm text-[#5f6368] leading-relaxed">
                Implementation successfully assembled, executed, and validated against functional requirements without synthetic metrics or artificial inflation.
              </p>
            </section>

            {/* 12. Future Improvements */}
            {project.futureImprovements && (
              <section className="p-6 sm:p-7 rounded-[24px] bg-white border border-[#e8eaed] shadow-xs">
                <h2 className="text-lg sm:text-xl font-bold text-[#202124] mb-3">
                  Planned Future Improvements
                </h2>
                <ul className="space-y-2">
                  {project.futureImprovements.map((imp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#5f6368]">
                      <span className="text-[#1a73e8] font-bold">•</span>
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 13. Explore Related Projects */}
            <section className="pt-8 border-t border-[#e8eaed]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#80868b] mb-4">
                Explore Other Engineering Case Studies
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.id}
                    to={rel.path}
                    className="p-5 rounded-2xl bg-white border border-[#e8eaed] hover:border-[#1a73e8] hover:shadow-xs transition-all group flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-[#1a73e8] uppercase">
                        {rel.category}
                      </span>
                      <h4 className="font-bold text-base text-[#202124] group-hover:text-[#1a73e8] transition-colors mt-0.5">
                        {rel.title}
                      </h4>
                    </div>
                    <ArrowRight size={17} className="text-[#80868b] group-hover:text-[#1a73e8] transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
