import React from "react";
import { motion as Motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  GraduationCap,
  BookOpen,
} from "lucide-react";

const workExperiences = [
  {
    designation: "MERN Full Stack Developer",
    company: "Webmintra Technologies",
    location: "Noida",
    duration: "June 2025 – Present",
    responsibilities: [
      "Develop and maintain production web applications using MERN stack.",
      "Deliver features from requirements through deployment.",
      "Use LLMs and Prompt Engineering in AI-assisted development workflows.",
      "Diagnose and resolve frontend and backend issues.",
      "Collaborate with cross-functional global teams to implement and optimize application features.",
    ],
  },
  {
    designation: "MERN Full Stack Developer",
    company: "Britinnca Overseas Education Pvt. Ltd.",
    location: null,
    duration: "February 2025 – May 2025",
    responsibilities: [
      "Built full-stack application features for a platform serving 1,000+ users.",
      "Developed reusable and responsive React components.",
      "Improved UI performance by 25%.",
      "Implemented REST APIs with JWT authentication and role-based access control.",
      "Optimized MongoDB queries, reducing average response time by 30%.",
    ],
  },
  {
    designation: "Freelance Full Stack Developer",
    company: "Independent / Client Projects",
    location: "Remote",
    duration: "Freelance",
    responsibilities: [
      "Design and develop responsive business websites, e-commerce platforms, and custom web applications for clients.",
      "Build and deploy projects such as Altera Interior, Paridhi Pharma, and Weafix Studios.",
      "Implement contact forms, WhatsApp integrations, REST APIs, authentication, and CI/CD deployments.",
      "Work directly with business owners from requirement gathering through launch and ongoing maintenance.",
    ],
  },
];

const coursework = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
  "Object-Oriented Programming",
];

const trainingTech = ["PHP", "HTML", "CSS", "JavaScript"];

const Experience = () => {
  return (
    <section id="experience" className="py-12 md:py-16 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#06B6D4] font-semibold mb-3">
              Career &amp; Background
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Work <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Professional full-stack engineering experience, technical training,
              and academic foundation.
            </p>
          </Motion.div>

          {/* Vertical Timeline */}
          <div className="max-w-4xl mx-auto mb-10">
            {workExperiences.map((exp, index) => (
              <Motion.div
                key={`${exp.company}-${exp.duration}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="relative pl-8 sm:pl-10 pb-10 last:pb-0"
              >
                {/* Timeline Line */}
                <div className="absolute left-[11px] top-2 bottom-0 w-px bg-gradient-to-b from-[#2563EB] via-[#7C3AED]/60 to-transparent" />

                {/* Glowing Node */}
                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white dark:bg-[#030712] border-2 border-[#2563EB] dark:border-[#06B6D4] flex items-center justify-center shadow-[0_0_16px_rgba(37,99,235,0.45)]">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]" />
                </div>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {exp.designation}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 dark:bg-[#2563EB]/15 text-[#2563EB] dark:text-[#06B6D4] border border-blue-200 dark:border-[#2563EB]/30 w-fit">
                      <Calendar size={13} />
                      {exp.duration}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mb-5 text-sm sm:text-base">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#7C3AED] dark:text-purple-300">
                      <Briefcase size={16} />
                      {exp.company}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-white/[0.08]">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#06B6D4] shrink-0 mt-1"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Motion.div>
            ))}
          </div>

          {/* Internship & Training + Education Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Internship & Training Card */}
            <Motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#06B6D4] to-[#2563EB] flex items-center justify-center text-white shadow-lg">
                    <Award size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] dark:text-[#06B6D4] font-semibold">
                      Internship &amp; Training
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Summer Training – IIT Kanpur
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  Completed summer training at IIT Kanpur and developed dynamic
                  web applications using PHP, HTML, CSS and JavaScript.
                </p>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {trainingTech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono font-medium rounded-lg bg-cyan-50 dark:bg-[#06B6D4]/10 text-cyan-700 dark:text-[#06B6D4] border border-cyan-200 dark:border-[#06B6D4]/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Motion.div>

            {/* Education Card */}
            <Motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#2563EB] flex items-center justify-center text-white shadow-lg">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#7C3AED] dark:text-purple-400 font-semibold">
                      Education
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      B.Tech in Computer Science and Engineering
                    </h3>
                  </div>
                </div>

                <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm sm:text-base mb-2">
                  Ambalika Institute of Management and Technology
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300">
                    <Calendar size={12} />
                    August 2020 – June 2024
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-purple-50 dark:bg-[#7C3AED]/15 text-[#7C3AED] dark:text-purple-300 border border-purple-200 dark:border-[#7C3AED]/30 font-semibold">
                    CGPA: 7.0/10
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <BookOpen size={13} />
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.08]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </Motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
