<<<<<<< HEAD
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
=======
import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { personalInfo } from "../data/portfolio";
import { Menu, X, Download } from "lucide-react";
import logoImg from "../assets/logo_tight.png";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const location = useLocation();
  const isHome = location.pathname === "/";

  // Track active section on scroll
  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const item of navItems) {
        const id = item.href.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.label);
            break;
          }
        }
      }
    };

>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

<<<<<<< HEAD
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
=======
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
    };
  }, [isOpen]);

  const handleNavClick = (e, href, label) => {
<<<<<<< HEAD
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
=======
    setActiveSection(label);
    if (!isHome) {
      e.preventDefault();
      window.location.href = "/" + href;
    } else {
      setIsOpen(false);
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
    }
  };

  return (
    <>
<<<<<<< HEAD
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
=======
      {/* Floating Pill Header Wrapper */}
      <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-5xl bg-white/95 backdrop-blur-md border border-[#e8eaed] rounded-full px-4 sm:px-6 py-2 shadow-[0_4px_24px_rgba(60,64,67,0.08)] flex items-center justify-between transition-all">

          {/* Left Brand: Custom Logo + Name + Divider */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 group focus:outline-none"
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              aria-label="Rajneesh Kumar Home"
            >
              <img
                src={logoImg}
                alt="Rajneesh Kumar Logo"
<<<<<<< HEAD
                className="w-7 h-7 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:scale-105 transition-transform"
              />
              <span className="font-bold text-[13px] sm:text-[15px] text-[#202124] tracking-tight truncate">
                {personalInfo.name}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
=======
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="font-bold text-[15px] sm:text-base text-[#202124] tracking-tight whitespace-nowrap">
                {personalInfo.name}
              </span>
            </Link>

            {/* Vertical Divider */}
            <span className="hidden sm:inline-block h-4 w-[1px] bg-[#dadce0] mx-0.5" />
          </div>

          {/* Center Navigation Links (Matching Image 2) */}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
          <nav
            className="hidden lg:flex items-center gap-1 text-[13.5px]"
            aria-label="Main Navigation"
          >
<<<<<<< HEAD
            {navLinks.map((link) => {
              const isActive = isHome && activeSection === link.label;
=======
            {navItems.map((link) => {
              const isActive = activeSection === link.label;
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
<<<<<<< HEAD
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-[#e8f0fe] text-[#1a73e8] font-semibold"
                      : "text-[#3c4043] hover:text-[#1a73e8] hover:bg-[#f8f9fa] font-medium"
                  }`}
=======
                  className={`px-3.5 py-1.5 rounded-full transition-all duration-200 ${isActive
                      ? "bg-[#e8f0fe] text-[#1a73e8] font-semibold"
                      : "text-[#3c4043] hover:text-[#1a73e8] font-medium"
                    }`}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

<<<<<<< HEAD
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
=======
          {/* Right Actions: Resume Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Blue Resume Button */}
            <a
              href={personalInfo.resumePath}
              download
              className="inline-flex items-center gap-1.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-[13px] font-semibold px-4 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow whitespace-nowrap"
            >
              <Download size={14} className="stroke-[2.5]" />
              <span>Resume</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-1.5 text-[#5f6368] hover:text-[#202124] rounded-full focus:outline-none"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-white lg:hidden pt-24 px-6 flex flex-col justify-between pb-10 animate-in fade-in duration-200">
          <nav className="flex flex-col gap-2">
            {navItems.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.label)}
                className={`py-3 px-4 text-base font-medium rounded-2xl transition-colors ${activeSection === link.label
                    ? "bg-[#e8f0fe] text-[#1a73e8] font-semibold"
                    : "text-[#202124] hover:bg-[#f8f9fa]"
                  }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-[#e8eaed] flex flex-col gap-3">
            <a
              href={personalInfo.resumePath}
              download
              className="w-full text-center py-3 bg-[#1a73e8] text-white rounded-full font-semibold shadow-sm hover:bg-[#1557b0] transition-colors flex items-center justify-center gap-2"
            >
              <Download size={15} />
              <span>Download Resume</span>
              <Download size={15} />
            </a>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
          </div>
        </div>
      )}
    </>
  );
}
