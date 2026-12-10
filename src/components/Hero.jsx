import React from "react";
import { motion as Motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  Sparkles,
  Code2,
  Layers,
} from "lucide-react";
import profileImg from "../assets/sahendra_.png";

const RESUME_URL =
  "https://drive.google.com/file/d/18aLoevKfynZJmSCn_PDZI9Z0jKt0d5xw/view?usp=drive_link";

const highlights = [
  "1+ Year of Professional Experience",
  "MERN Stack Developer",
  "Freelance Web & CRM Developer",
  "Frontend & Backend Development",
  "AI-assisted Development",
  "Web Applications & CRM Solutions",
];

const Hero = () => {
  return (
    <section
      id="home"
      className="flex items-center relative overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16"
    >
      {/* Animated Gradient Glows */}
      <Motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-20 right-[8%] w-80 h-80 rounded-full bg-gradient-to-br from-[#2563EB]/25 to-[#7C3AED]/25 blur-[110px] -z-10 pointer-events-none"
      />
      <Motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
          delay: 1.5,
        }}
        className="absolute bottom-12 left-[6%] w-96 h-96 rounded-full bg-gradient-to-tr from-[#06B6D4]/20 to-[#2563EB]/20 blur-[120px] -z-10 pointer-events-none"
      />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Designation Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-blue-50 dark:bg-[#0B0F19] border border-blue-200 dark:border-[#2563EB]/40 text-[#2563EB] dark:text-[#06B6D4] text-xs sm:text-sm font-semibold shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#06B6D4]" />
              </span>
              MERN Full Stack Developer &amp; Freelancer
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white mb-5">
              Hi, I&apos;m{" "}
              <span className="text-gradient">Sahendra Kumar</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 mb-7 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              I build modern, scalable and high-performance web applications,
              CRM systems and AI-powered digital solutions.
            </p>

            {/* Key Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-8 max-w-2xl mx-auto lg:mx-0">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium glass-card text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2
                    size={14}
                    className="text-[#06B6D4] shrink-0"
                  />
                  {item}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold btn-gradient"
              >
                View My Projects
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold glass-card glass-card-hover text-slate-800 dark:text-white"
              >
                <Download size={17} className="text-[#2563EB] dark:text-[#06B6D4]" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold border border-[#2563EB]/30 bg-blue-50/80 dark:bg-[#7C3AED]/10 text-[#2563EB] dark:text-purple-300 hover:bg-blue-100/80 dark:hover:bg-[#7C3AED]/20 transition-all hover:-translate-y-0.5"
              >
                Hire Me
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold mr-1">
                Connect
              </span>
              <a
                href="https://github.com/Sahendra-89"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-white"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/sahendra-yadav-19a86823a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:sahendra2976@gmail.com"
                aria-label="Email Sahendra Kumar"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-purple-400"
              >
                <Mail size={20} />
              </a>
            </div>
          </Motion.div>

          {/* Right Profile Visual */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[23rem] lg:h-[23rem]">
              {/* Animated Gradient Halo */}
              <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-tr from-[#2563EB] via-[#06B6D4] to-[#7C3AED] opacity-65 blur-md animate-pulse" />

              {/* Profile Card */}
              <div className="relative w-full h-full rounded-[2rem] p-2 bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden">
                <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-slate-100 dark:bg-[#030712] relative">
                  <img
                    src={profileImg}
                    alt="Sahendra Kumar - MERN Full Stack Developer"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030712]/90 via-[#030712]/40 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs">
                    <span className="font-mono text-[#06B6D4] flex items-center gap-1.5 font-medium">
                      <Sparkles size={13} />
                      Sahendra Kumar
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-white/15 backdrop-blur-md text-white border border-white/15 font-medium">
                      1+ Yr Exp
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Tech Pill Top-Right */}
              <Motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="hidden sm:flex absolute -top-4 -right-5 px-3.5 py-2.5 rounded-2xl glass-card items-center gap-2.5 shadow-xl"
              >
                <div className="w-8 h-8 rounded-lg bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#2563EB] dark:text-[#06B6D4]">
                  <Code2 size={16} />
                </div>
                <div className="text-left">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-none">
                    MERN &amp; Next.js
                  </p>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white mt-0.5">
                    Full Stack
                  </p>
                </div>
              </Motion.div>

              {/* Floating Tech Pill Bottom-Left */}
              <Motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.5,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="hidden sm:flex absolute -bottom-4 -left-5 px-3.5 py-2.5 rounded-2xl glass-card items-center gap-2.5 shadow-xl"
              >
                <div className="w-8 h-8 rounded-lg bg-[#7C3AED]/15 border border-[#7C3AED]/30 flex items-center justify-center text-[#7C3AED] dark:text-purple-400">
                  <Layers size={16} />
                </div>
                <div className="text-left">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-none">
                    Web, CRM &amp; AI
                  </p>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white mt-0.5">
                    Scalable Apps
                  </p>
                </div>
              </Motion.div>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
