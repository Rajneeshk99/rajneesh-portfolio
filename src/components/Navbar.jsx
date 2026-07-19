import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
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

  const handleNavClick = (e, href) => {
    if (!isHome) {
      e.preventDefault();
      window.location.href = "/" + href;
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Full-Screen Overlay — rendered outside the header so it's not clipped */}
      <div
        className={`fixed inset-0 z-[60] bg-black/[0.97] backdrop-blur-2xl transition-all duration-500 md:hidden flex flex-col items-center justify-center gap-10 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link, index) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="text-3xl font-bold text-white hover:text-purple-400 transition-all duration-300 uppercase tracking-[6px]"
            style={{
              transitionDelay: isOpen ? `${index * 80}ms` : "0ms",
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
              opacity: isOpen ? 1 : 0,
            }}
          >
            {link.label}
          </a>
        ))}

        {/* Close button inside overlay */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-5 right-6 w-10 h-10 flex items-center justify-center text-white"
          aria-label="Close navigation menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="4" y1="4" x2="20" y2="20" />
            <line x1="20" y1="4" x2="4" y2="20" />
          </svg>
        </button>
      </div>

      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-black/60 border-b border-white/10 shadow-lg shadow-black/20"
            : "backdrop-blur-md bg-black/30 border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto h-16 px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className="text-xl font-bold tracking-[0.25em] text-white cursor-pointer hover:text-purple-400 transition-colors duration-300"
          >
            RK
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] uppercase tracking-wider text-gray-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative hover:text-purple-400 transition-all duration-300 py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-purple-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 flex flex-col justify-center items-center gap-[6px] z-[70]"
            aria-label="Toggle navigation menu"
          >
            <span
              className={`block w-6 h-[2px] bg-white transition-all duration-300 origin-center ${
                isOpen ? "rotate-45 translate-y-[8px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
                isOpen ? "opacity-0 scale-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-white transition-all duration-300 origin-center ${
                isOpen ? "-rotate-45 -translate-y-[8px]" : ""
              }`}
            />
          </button>
        </div>
      </header>
    </>
  );
}

export default Navbar;