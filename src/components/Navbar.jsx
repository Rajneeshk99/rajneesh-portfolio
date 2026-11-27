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

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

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
    };
  }, [isOpen]);

  const handleNavClick = (e, href, label) => {
    setActiveSection(label);
    if (!isHome) {
      e.preventDefault();
      window.location.href = "/" + href;
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Floating Pill Header Wrapper */}
      <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-5xl bg-white/95 backdrop-blur-md border border-[#e8eaed] rounded-full px-4 sm:px-6 py-2 shadow-[0_4px_24px_rgba(60,64,67,0.08)] flex items-center justify-between transition-all">

          {/* Left Brand: Custom Logo + Name + Divider */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 group focus:outline-none"
              aria-label="Rajneesh Kumar Home"
            >
              <img
                src={logoImg}
                alt="Rajneesh Kumar Logo"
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
          <nav
            className="hidden lg:flex items-center gap-1 text-[13.5px]"
            aria-label="Main Navigation"
          >
            {navItems.map((link) => {
              const isActive = activeSection === link.label;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
                  className={`px-3.5 py-1.5 rounded-full transition-all duration-200 ${isActive
                      ? "bg-[#e8f0fe] text-[#1a73e8] font-semibold"
                      : "text-[#3c4043] hover:text-[#1a73e8] font-medium"
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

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
          </div>
        </div>
      )}
    </>
  );
}
