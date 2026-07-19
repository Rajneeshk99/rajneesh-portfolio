function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-gray-500 py-10 px-6 md:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
          <p className="text-sm tracking-wide text-gray-400">
            Rajneesh Kumar
          </p>
          <span className="hidden sm:block text-gray-700">·</span>
          <p className="text-sm text-gray-600">
            © {currentYear} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Rajneeshk99"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-600 hover:text-purple-400 transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/rajneesh-kumar-80841b353/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-600 hover:text-purple-400 transition-colors duration-300"
          >
            LinkedIn
          </a>
          <span className="text-xs text-gray-700">
            Built with React + Vite
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
