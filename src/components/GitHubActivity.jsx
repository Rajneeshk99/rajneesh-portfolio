import { motion } from "framer-motion";
import { socialLinks } from "../data/portfolio";
<<<<<<< HEAD
import { ExternalLink, Code2 } from "lucide-react";
=======
import { GitPullRequest, Star, ExternalLink, Code2 } from "lucide-react";
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
import { Github } from "./Icons";

export default function GitHubActivity() {
  const repoHighlights = [
    {
      name: "women-safety-system",
      description: "React Native emergency telemetry & SOS alert system with offline AsyncStorage persistence.",
      language: "JavaScript / React Native",
      stars: 0,
    },
    {
      name: "cyber-threat-dashboard",
      description: "Full-stack ML-assisted intrusion and anomaly detection dashboard with JWT & MongoDB.",
      language: "React.js / Node.js",
      stars: 0,
    },
    {
      name: "hair-density-ai",
      description: "OpenCV and CNN-based diagnostic analysis of scalp macro images and follicular density.",
      language: "Python",
      stars: 0,
    }
  ];

  return (
    <section id="github-activity" className="py-20 md:py-28 bg-[#f8f9fa] border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full">
              Open Source
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
              GitHub Repositories
            </h2>
            <p className="mt-2 text-base text-[#5f6368]">
              Clean version control, modular code repositories, and documentation.
            </p>
          </div>

          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#202124] hover:bg-[#3c4043] px-5 py-2.5 rounded-full transition-colors shadow-sm self-start sm:self-auto"
          >
            <Github size={17} />
            <span>@Rajneeshk99 on GitHub</span>
            <ExternalLink size={13} />
          </a>
        </div>

        {/* Clean Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {repoHighlights.map((repo, index) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white border border-[#e8eaed] rounded-[20px] p-6 hover:border-[#dadce0] hover:shadow-[0_4px_16px_rgba(60,64,67,0.06)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#1a73e8]">
                    <Code2 size={15} />
                    public
                  </span>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#80868b] hover:text-[#202124] transition-colors"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>

                <h3 className="font-bold text-base text-[#202124] tracking-tight font-mono">
                  {repo.name}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-[#5f6368] leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#f1f3f4] flex items-center justify-between text-xs text-[#5f6368]">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1a73e8]" />
                  {repo.language}
                </span>
                <span className="font-mono text-[11px] text-[#80868b]">MIT License</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
