import React from "react";
import { ArrowUp, Github, Linkedin, Mail, Terminal } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.08] bg-white/70 dark:bg-[#030712]/90 backdrop-blur-lg">
      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Identity */}
          <div className="flex flex-col items-center lg:items-start gap-1">
            <a
              href="#home"
              className="flex items-center gap-2 font-display font-bold text-lg text-slate-900 dark:text-white"
            >
              <Terminal size={18} className="text-[#2563EB] dark:text-[#06B6D4]" />
              <span>
                Sahendra <span className="text-gradient">Kumar</span>
              </span>
            </a>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              MERN Full Stack Developer
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
              &copy; {new Date().getFullYear()} Sahendra Kumar. All rights reserved.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#2563EB] dark:hover:text-[#06B6D4] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/Sahendra-89"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/sahendra-yadav-19a86823a"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-[#06B6D4] hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:sahendra2976@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-purple-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              <Mail size={18} />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1.5 p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-white border border-slate-200 dark:border-white/10 transition-all"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
