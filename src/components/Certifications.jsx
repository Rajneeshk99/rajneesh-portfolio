import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../data/portfolio";
<<<<<<< HEAD
import {
  ExternalLink,
  X,
  Calendar,
  Building,
  Pause,
  Play,
  Award,
} from "lucide-react";
=======
import { ExternalLink, X, Calendar, Building, Sparkles } from "lucide-react";
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3

const filterTabs = [
  "All",
  "Courses",
  "Workshops",
  "Hackathons",
<<<<<<< HEAD
  "Recognition",
];

=======
  "Recognition"
];

// Map categories to Google-inspired subtle badge styles
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
const categoryStyles = {
  "Artificial Intelligence": "bg-[#e8f0fe] text-[#1a73e8] border-[#d2e3fc]",
  "Generative AI": "bg-[#fce8e6] text-[#c5221f] border-[#fad2cf]",
  "Cloud & Infrastructure": "bg-[#feefe3] text-[#b06000] border-[#fedfc8]",
<<<<<<< HEAD
  Hackathon: "bg-[#e6f4ea] text-[#137333] border-[#ceead6]",
  "Academic Recognition": "bg-[#f3e8fd] text-[#7627bb] border-[#e9d2fd]",
};

function CertificateCard({ item, onSelect, className = "" }) {
  const badgeClass =
    categoryStyles[item.category] ||
    "bg-[#f1f3f4] text-[#3c4043] border-[#dadce0]";

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`text-left bg-white border border-[#e8eaed] hover:border-[#1a73e8]/60 rounded-[20px] p-5 sm:p-6 hover:shadow-[0_8px_24px_rgba(60,64,67,0.08)] transition-all duration-200 flex flex-col justify-between group cursor-pointer ${className}`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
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

        <h3 className="font-bold text-base sm:text-[17px] text-[#202124] tracking-tight group-hover:text-[#1a73e8] transition-colors leading-snug">
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="text-xs font-semibold text-[#1a73e8] mt-1">
            {item.subtitle}
          </p>
        )}

        <p className="mt-2 text-xs sm:text-[13px] font-medium text-[#5f6368] flex items-start gap-1.5">
          <Building size={13} className="text-[#80868b] shrink-0 mt-0.5" />
          <span>{item.provider}</span>
        </p>

        <p className="mt-3 text-xs sm:text-[13px] text-[#5f6368] leading-relaxed line-clamp-3">
          {item.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#f1f3f4] flex items-center justify-between gap-2 w-full">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a73e8] group-hover:text-[#1557b0] transition-colors">
          <ExternalLink size={13} />
          <span>{item.certificateUrl ? "View Certificate" : "View Details"}</span>
        </span>
        {item.tools && item.tools.length > 0 && (
          <span className="text-[11px] text-[#80868b] font-medium">
            {item.tools.length} tools
          </span>
        )}
      </div>
    </button>
  );
}

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

=======
  "Hackathon": "bg-[#e6f4ea] text-[#137333] border-[#ceead6]",
  "Academic Recognition": "bg-[#f3e8fd] text-[#7627bb] border-[#e9d2fd]",
};

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Close modal on Escape key
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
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

<<<<<<< HEAD
  const useMarquee = filteredItems.length >= 3;
  const marqueeItems = useMarquee
    ? [...filteredItems, ...filteredItems]
    : filteredItems;

  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 md:py-24 bg-[#f8f9fa]/70 border-t border-[#e8eaed] overflow-hidden"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full">
              Certificates &amp; Recognition
            </span>
            <h2 className="mt-4 heading-section font-black text-[#202124]">
              Certificates &amp; Recognition
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5f6368] leading-relaxed">
              Learning, participating, and growing through certifications,
              technical training, workshops, and hands-on experiences. Click any
              card to inspect full details.
            </p>
          </div>

          {useMarquee && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#dadce0] hover:border-[#1a73e8] text-xs font-semibold text-[#3c4043] hover:text-[#1a73e8] transition-colors cursor-pointer shrink-0"
              aria-label={isPaused ? "Resume sliding animation" : "Pause sliding animation"}
            >
              {isPaused ? <Play size={13} /> : <Pause size={13} />}
              <span>{isPaused ? "Resume Slide" : "Pause Slide"}</span>
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#e8eaed] mb-8"
          role="tablist"
          aria-label="Filter certifications"
        >
=======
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
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
<<<<<<< HEAD
                type="button"
                role="tab"
                aria-selected={isActive}
=======
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#1a73e8] text-white shadow-xs"
<<<<<<< HEAD
                    : "bg-white text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124] border border-[#e8eaed]"
=======
                    : "bg-[#f8f9fa] text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124] border border-[#e8eaed]"
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

<<<<<<< HEAD
        {/* Sliding Marquee Container (when >= 3 items) or Clean Grid (when 1-2 items) */}
        {useMarquee ? (
          <div className="relative rounded-[22px] sm:rounded-[28px] border border-[#dadce0] bg-white p-4 sm:p-6 overflow-hidden shadow-xs">
            {/* Edge Fade Masks */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-white via-white/85 to-transparent z-10 motion-reduce:hidden"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-white via-white/85 to-transparent z-10 motion-reduce:hidden"
              aria-hidden="true"
            />

            <div className="overflow-hidden py-1">
              <div
                className="animate-marquee flex items-stretch gap-4 sm:gap-5 motion-reduce:grid motion-reduce:grid-cols-1 sm:motion-reduce:grid-cols-2 lg:motion-reduce:grid-cols-3 motion-reduce:w-full"
                style={{
                  animationDuration: "38s",
                  animationPlayState: isPaused ? "paused" : undefined,
                }}
              >
                {marqueeItems.map((item, idx) => (
                  <CertificateCard
                    key={`${item.id || item.title}-${idx}`}
                    item={item}
                    onSelect={setSelectedCertificate}
                    className={`w-[265px] sm:w-[320px] md:w-[345px] shrink-0 motion-reduce:w-auto ${
                      idx >= filteredItems.length ? "motion-reduce:hidden" : ""
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredItems.map((item) => (
              <CertificateCard
                key={item.id || item.title}
                item={item}
                onSelect={setSelectedCertificate}
              />
            ))}
          </div>
        )}
      </div>

      {/* Certificate Details / Image Modal */}
=======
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
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
<<<<<<< HEAD
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
            onClick={() => setSelectedCertificate(null)}
          >
            <div
              className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-[#e8eaed]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 sm:p-5 bg-white border-b border-[#e8eaed] flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border mb-2 ${
                      categoryStyles[selectedCertificate.category] ||
                      "bg-[#f1f3f4] text-[#3c4043] border-[#dadce0]"
                    }`}
                  >
                    {selectedCertificate.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#202124]">
                    {selectedCertificate.title}
                  </h3>
                  {selectedCertificate.subtitle && (
                    <p className="text-xs font-semibold text-[#1a73e8] mt-0.5">
                      {selectedCertificate.subtitle}
                    </p>
                  )}
                  <p className="text-xs text-[#5f6368] mt-1">
                    {selectedCertificate.provider}
                    {selectedCertificate.date
                      ? ` • ${selectedCertificate.date}`
                      : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  className="p-1.5 rounded-full hover:bg-[#f1f3f4] text-[#5f6368] transition-colors cursor-pointer shrink-0"
                  aria-label="Close certificate details"
=======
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
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                >
                  <X size={18} />
                </button>
              </div>

<<<<<<< HEAD
              <div className="p-5 sm:p-6 bg-[#f8f9fa] space-y-4 max-h-[75vh] overflow-y-auto">
                {selectedCertificate.certificateUrl ? (
                  <img
                    src={selectedCertificate.certificateUrl}
                    alt={selectedCertificate.title}
                    className="max-w-full h-auto object-contain rounded-xl shadow-sm mx-auto"
                  />
                ) : (
                  <div className="bg-white border border-[#e8eaed] rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2.5 text-[#1a73e8]">
                      <Award size={18} />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        Credential Summary
                      </span>
                    </div>
                    <p className="text-sm text-[#3c4043] leading-relaxed">
                      {selectedCertificate.description}
                    </p>
                    {selectedCertificate.tools &&
                      selectedCertificate.tools.length > 0 && (
                        <div className="pt-3 border-t border-[#f1f3f4] flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#80868b] mr-1">
                            Tools:
                          </span>
                          {selectedCertificate.tools.map((tool) => (
                            <span
                              key={tool}
                              className="text-xs font-medium bg-[#f8f9fa] border border-[#e8eaed] text-[#3c4043] px-2.5 py-0.5 rounded-md"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                )}
=======
              <div className="p-4 bg-[#f8f9fa] flex items-center justify-center max-h-[75vh] overflow-auto">
                <img
                  src={selectedCertificate.certificateUrl}
                  alt={selectedCertificate.title}
                  className="max-w-full h-auto object-contain rounded-lg shadow-sm"
                />
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
