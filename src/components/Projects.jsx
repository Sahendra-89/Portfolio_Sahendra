import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  CheckCircle2,
  X,
  ArrowUpRight,
} from "lucide-react";
import alteraInteriorImg from "../assets/projects/altera-interior.jpg";
import paridhiPharmaImg from "../assets/projects/paridhi-pharma.jpg";
import weafixStudiosImg from "../assets/projects/weafix-studios.svg";
import speechToTextImg from "../assets/projects/speech-to-text.svg";
import alteraAttendanceImg from "../assets/projects/altera-attendance.svg";
import alteraCrmImg from "../assets/projects/altera-crm.jpg";

const filterCategories = [
  "All Projects",
  "Websites",
  "Mobile Applications",
  "CRM & Software",
  "AI Applications",
];

const projects = [
  {
    id: "altera-interior",
    title: "Altera Interior",
    category: "Interior Design Website",
    filterGroup: "Websites",
    description:
      "Designed and developed a responsive business website for an interior design studio.",
    technologies: ["React.js", "EmailJS", "Vercel"],
    features: [
      "Responsive website",
      "WhatsApp Click-to-Chat integration",
      "EmailJS contact form",
      "GitHub CI/CD deployment",
    ],
    liveUrl: "https://alterainterior.com/",
    buttonLabel: "View Live Website",
    image: alteraInteriorImg,
  },
  {
    id: "paridhi-pharma",
    title: "Paridhi Pharma",
    category: "Pharmacy E-commerce Website",
    filterGroup: "Websites",
    description:
      "Developed a full-stack e-commerce platform for browsing and ordering medicines, healthcare devices and wellness products.",
    technologies: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "Supabase",
    ],
    features: [
      "Product catalog",
      "Shopping cart",
      "Checkout",
      "User authentication",
      "Order management",
      "Prescription uploads",
      "REST APIs",
    ],
    liveUrl: "https://www.paridhipharma.in/",
    buttonLabel: "View Live Website",
    image: paridhiPharmaImg,
  },
  {
    id: "weafix-studios",
    title: "Weafix Studios",
    category: "Business / Creative Website",
    filterGroup: "Websites",
    description:
      "Live client business and creative studio website designed and deployed for online brand presence and client inquiries.",
    technologies: [],
    features: ["Live client project"],
    liveUrl: "https://weafixstudios.com/",
    buttonLabel: "View Live Website",
    image: weafixStudiosImg,
  },
  {
    id: "speech-to-text-ai",
    title: "Speech-to-Text AI",
    category: "AI Application",
    filterGroup: "AI Applications",
    description:
      "Real-time speech-to-text application with a focus on multilingual transcription.",
    technologies: [],
    features: ["Real-time speech-to-text", "Multilingual transcription"],
    liveUrl: "https://speech-to-textt-silk.vercel.app/",
    buttonLabel: "View Live Application",
    image: speechToTextImg,
  },
  {
    id: "altera-attendance-app",
    title: "Altera Interior Attendance App",
    category: "Mobile Application",
    filterGroup: "Mobile Applications",
    description:
      "Developed a mobile attendance application for employee attendance management.",
    technologies: ["React Native", "JavaScript"],
    features: [
      "Mobile application screens",
      "Attendance management workflows",
      "Reusable React Native components",
      "API integration for attendance data and employee workflows",
    ],
    liveUrl: null,
    buttonLabel: "View Project Details",
    image: alteraAttendanceImg,
  },
  {
    id: "altera-crm-dashboard",
    title: "Altera CRM Software & Admin Dashboard",
    category: "CRM / Business Management Software",
    filterGroup: "CRM & Software",
    description:
      "CRM software and admin dashboard interface built to support Altera business management workflows.",
    technologies: [],
    features: [
      "CRM & Admin Dashboard interface",
      "Business management workflow support",
    ],
    liveUrl: null,
    buttonLabel: "View Dashboard Details",
    image: alteraCrmImg,
  },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section id="projects" className="py-12 md:py-16 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-8"
          >
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#06B6D4] font-semibold mb-3">
              Portfolio Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Production websites, full-stack platforms, mobile applications,
              CRM software, and AI-powered tools.
            </p>
          </Motion.div>

          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-9"
          >
            {filterCategories.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "btn-gradient"
                      : "glass-card text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-[#2563EB]/40"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <Motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <Motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  {/* Project Preview Image */}
                  <div className="relative h-48 bg-[#F4F6FB] dark:bg-[#0B0F19] border-b border-slate-200/70 dark:border-white/[0.08] overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-white/90 dark:bg-[#030712]/85 backdrop-blur-md text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-sm truncate max-w-[200px]">
                      {project.category}
                    </span>
                  </div>

                    {/* Card Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#2563EB] dark:group-hover:text-[#06B6D4] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {/* Verified Features List */}
                      {project.features.length > 0 && (
                        <ul className="space-y-1.5 mb-5 flex-grow">
                          {project.features.slice(0, 4).map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                            >
                              <CheckCircle2
                                size={13}
                                className="text-[#06B6D4] shrink-0 mt-0.5"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Verified Technologies */}
                      {project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-md bg-blue-50 dark:bg-[#2563EB]/10 text-[#2563EB] dark:text-[#06B6D4] border border-blue-200 dark:border-[#2563EB]/25"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Action Button */}
                      <div className="pt-4 mt-auto border-t border-slate-200 dark:border-white/[0.08]">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold btn-gradient"
                          >
                            {project.buttonLabel}
                            <ExternalLink size={15} />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold btn-gradient"
                          >
                            {project.buttonLabel}
                            <ArrowUpRight size={16} />
                          </button>
                        )}
                      </div>
                    </div>
                  </Motion.article>
                ))}
            </AnimatePresence>
          </Motion.div>
        </div>
      </div>

      {/* Project Details Modal (for non-URL projects) */}
      <AnimatePresence>
        {selectedProject && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <Motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-white/15 p-6 sm:p-8 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>

              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 dark:bg-[#2563EB]/15 text-[#2563EB] dark:text-[#06B6D4] border border-blue-200 dark:border-[#2563EB]/30 mb-3">
                {selectedProject.category}
              </span>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 pr-8">
                {selectedProject.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              {selectedProject.features.length > 0 && (
                <div className="mb-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#06B6D4] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.technologies.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono font-medium rounded-lg bg-blue-50 dark:bg-[#2563EB]/15 text-[#2563EB] dark:text-[#06B6D4] border border-blue-200 dark:border-[#2563EB]/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 rounded-xl text-sm font-semibold btn-gradient"
                >
                  Discuss Similar Project
                </a>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
