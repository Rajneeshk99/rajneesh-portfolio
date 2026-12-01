<<<<<<< HEAD
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLenis } from "lenis/react";
import { navLinks, personalInfo, socialLinks } from "../data/portfolio";
import { Github, Linkedin, MailIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();
  const isHome = location.pathname === "/";

  const handleLinkClick = (e, href) => {
    e.preventDefault();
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
    }
  };

  return (
    <footer className="bg-white border-t border-[#e8eaed] py-8 sm:py-10 text-[#5f6368]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pb-6 border-b border-[#f1f3f4]">
          <Link
            to="/"
            className="text-sm font-bold text-[#202124] tracking-tight hover:text-[#1a73e8] transition-colors"
          >
            {personalInfo.name}
          </Link>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium"
            aria-label="Footer Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="hover:text-[#1a73e8] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] hover:border-[#dadce0] flex items-center justify-center transition-colors"
            >
              <Github size={15} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] hover:border-[#dadce0] flex items-center justify-center transition-colors"
            >
              <Linkedin size={15} />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                personalInfo.email
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
              className="w-8 h-8 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] hover:border-[#dadce0] flex items-center justify-center transition-colors"
            >
              <MailIcon size={15} />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#80868b] text-center sm:text-left">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p>Built with React &amp; modern engineering principles.</p>
        </div>
=======
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#e8eaed] py-8 px-5 sm:px-8 text-[#80868b]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
        <p>Built with React & modern engineering principles.</p>
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
      </div>
    </footer>
  );
}
