import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#e8eaed] py-8 px-5 sm:px-8 text-[#80868b]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
        <p>Built with React & modern engineering principles.</p>
      </div>
    </footer>
  );
}
