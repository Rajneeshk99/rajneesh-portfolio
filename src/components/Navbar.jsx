import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useLenis } from "lenis/react";
import { navLinks, personalInfo } from "../data/portfolio";
import { Menu, X, Download } from "lucide-react";
import logoImg from "../assets/logo_tight.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();
  const isHome = location.pathname === "/";

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Track active section and scroll elevation on home page
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      if (!isHome) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection("Contact");
        return;
      }

      const offset = 150;
      let current = navLinks[0].label;

      for (const item of navLinks) {
        const id = item.href.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= offset) {
            current = item.label;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  // Lock body scroll and support Escape key when mobile drawer is open
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleNavClick = (e, href, label) => {
    e.preventDefault();
    setActiveSection(label);
    setIsOpen(false);

    if (!isHome) {
      navigate("/" + href);
      return;
    }

    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -88 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <>
      <header className="fixed top-2.5 sm:top-3 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto w-full max-w-6xl rounded-full px-3 sm:px-5 py-1.5 flex items-center justify-between gap-2 transition-all duration-200 border ${
            scrolled
              ? "bg-white/95 backdrop-blur-md border-[#dadce0] shadow-[0_6px_28px_rgba(60,64,67,0.1)]"
              : "bg-white/90 backdrop-blur-md border-[#e8eaed] shadow-[0_4px_20px_rgba(60,64,67,0.06)]"
          }`}
        >
          {/* Left Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2 group focus-visible:outline-none min-w-0"
              aria-label="Rajneesh Kumar Home"
            >
              <img
                src={logoImg}
                alt="Rajneesh Kumar Logo"
                className="w-7 h-7 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:scale-105 transition-transform"
              />
              <span className="font-bold text-[13px] sm:text-[15px] text-[#202124] tracking-tight truncate">
                {personalInfo.name}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1 text-[13.5px]"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = isHome && activeSection === link.label;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-[#e8f0fe] text-[#1a73e8] font-semibold"
                      : "text-[#3c4043] hover:text-[#1a73e8] hover:bg-[#f8f9fa] font-medium"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Resume Button + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={personalInfo.resumePath}
              download="Rajneesh_Kumar_Resume.pdf"
              className="inline-flex items-center gap-1.5 bg-[#1a73e8] hover:bg-[#1557b0] active:scale-[0.98] text-white text-xs sm:text-[13px] font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-200 shadow-xs whitespace-nowrap"
            >
              <Download size={13} className="stroke-[2.5] shrink-0" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 inline-flex items-center justify-center text-[#3c4043] hover:text-[#202124] hover:bg-[#f1f3f4] rounded-full transition-colors cursor-pointer"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 lg:hidden bg-black/25 backdrop-blur-[2px]"
          onClick={closeMenu}
        >
          <div
            className="h-full w-full bg-white pt-20 px-5 pb-8 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-1.5 mt-2" aria-label="Mobile Navigation Links">
              {navLinks.map((link) => {
                const isActive = isHome && activeSection === link.label;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.label)}
                    aria-current={isActive ? "page" : undefined}
                    className={`py-3.5 px-4 text-base font-medium rounded-2xl transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-[#e8f0fe] text-[#1a73e8] font-semibold"
                        : "text-[#202124] hover:bg-[#f8f9fa]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#1a73e8]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-[#e8eaed] flex flex-col gap-3">
              <a
                href={personalInfo.resumePath}
                download="Rajneesh_Kumar_Resume.pdf"
                onClick={closeMenu}
                className="w-full py-3.5 px-5 bg-[#1a73e8] text-white rounded-full font-semibold shadow-sm hover:bg-[#1557b0] transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                onClick={closeMenu}
                className="w-full py-3 px-5 bg-[#f8f9fa] text-[#202124] border border-[#dadce0] rounded-full font-medium hover:bg-[#f1f3f4] transition-colors text-center text-sm break-all"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
