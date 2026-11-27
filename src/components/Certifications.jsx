import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../data/portfolio";
import { ExternalLink, X, Calendar, Building, Sparkles } from "lucide-react";

const filterTabs = [
  "All",
  "Courses",
  "Workshops",
  "Hackathons",
  "Recognition"
];

// Map categories to Google-inspired subtle badge styles
const categoryStyles = {
  "Artificial Intelligence": "bg-[#e8f0fe] text-[#1a73e8] border-[#d2e3fc]",
  "Generative AI": "bg-[#fce8e6] text-[#c5221f] border-[#fad2cf]",
  "Cloud & Infrastructure": "bg-[#feefe3] text-[#b06000] border-[#fedfc8]",
  "Hackathon": "bg-[#e6f4ea] text-[#137333] border-[#ceead6]",
  "Academic Recognition": "bg-[#f3e8fd] text-[#7627bb] border-[#e9d2fd]",
};

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCertificate(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredItems = certifications.filter((item) => {
    if (activeFilter === "All") return true;
    return item.filterCategory === activeFilter;
  });

  return (
    <section id="certifications" className="py-20 md:py-28 bg-white border-t border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
            CERTIFICATES & RECOGNITION
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[40px] font-black text-[#202124] tracking-tight leading-[1.15]">
            Certificates & Recognition
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
            Learning, participating, and growing through certifications, technical training, workshops, and hands-on experiences.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#f1f3f4] mb-8">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#1a73e8] text-white shadow-xs"
                    : "bg-[#f8f9fa] text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124] border border-[#e8eaed]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid: 3 columns desktop, 2 columns tablet, 1 column mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const badgeClass =
                categoryStyles[item.category] || "bg-[#f1f3f4] text-[#3c4043] border-[#dadce0]";

              return (
                <motion.div
                  key={item.id || item.title}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="bg-white border border-[#e8eaed] rounded-[20px] p-5 sm:p-6 hover:border-[#dadce0] hover:shadow-[0_4px_20px_rgba(60,64,67,0.06)] transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Meta: Category Pill + Date (if available) */}
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeClass}`}
                      >
                        {item.category}
                      </span>
                      {item.date && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#80868b] shrink-0">
                          <Calendar size={12} />
                          <span>{item.date}</span>
                        </span>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="font-bold text-base sm:text-lg text-[#202124] tracking-tight group-hover:text-[#1a73e8] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="text-xs font-semibold text-[#1a73e8] mt-0.5">
                        {item.subtitle}
                      </p>
                    )}

                    {/* Organization / Provider */}
                    <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#5f6368] flex items-center gap-1.5">
                      <Building size={13} className="text-[#80868b] shrink-0" />
                      <span>{item.provider}</span>
                    </p>

                    {/* Description */}
                    <p className="mt-3 text-xs sm:text-[13px] text-[#5f6368] leading-relaxed">
                      {item.description}
                    </p>

                    {/* Tools Explored Tags (for GenAI workshop) */}
                    {item.tools && item.tools.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[#f1f3f4] flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#80868b] mr-1">
                          Tools:
                        </span>
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-[10.5px] font-medium bg-[#f8f9fa] border border-[#e8eaed] text-[#3c4043] px-2 py-0.5 rounded-md"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom Strip: Certificate Link only if available */}
                  {item.certificateUrl && (
                    <div className="mt-5 pt-3.5 border-t border-[#f1f3f4] flex items-center justify-between">
                      <button
                        onClick={() => setSelectedCertificate(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a73e8] hover:text-[#1557b0] transition-colors cursor-pointer"
                      >
                        <ExternalLink size={13} />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

      {/* Certificate Modal Lightbox (active only if user clicks an actual certificate) */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
            onClick={() => setSelectedCertificate(null)}
          >
            <div
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 bg-white border-b border-[#e8eaed] flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#202124]">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-xs text-[#5f6368]">{selectedCertificate.provider}</p>
                </div>
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="p-1.5 rounded-full hover:bg-[#f1f3f4] text-[#5f6368] transition-colors cursor-pointer"
                  aria-label="Close certificate"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-4 bg-[#f8f9fa] flex items-center justify-center max-h-[75vh] overflow-auto">
                <img
                  src={selectedCertificate.certificateUrl}
                  alt={selectedCertificate.title}
                  className="max-w-full h-auto object-contain rounded-lg shadow-sm"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
