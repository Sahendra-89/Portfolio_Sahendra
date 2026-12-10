import React from "react";
import { motion as Motion } from "framer-motion";
import {
  Layout as LayoutIcon,
  Server,
  Database,
  Wrench,
  Cpu,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: LayoutIcon,
    gradient: "from-[#2563EB] to-[#06B6D4]",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "React Native",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    gradient: "from-[#2563EB] to-[#7C3AED]",
    skills: ["Node.js", "Express.js", "Python", "PHP"],
  },
  {
    title: "Database",
    icon: Database,
    gradient: "from-[#06B6D4] to-[#2563EB]",
    skills: ["MongoDB", "MySQL", "SQL", "Supabase"],
  },
  {
    title: "Tools & Practices",
    icon: Wrench,
    gradient: "from-[#7C3AED] to-[#2563EB]",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "CI/CD",
      "REST API Design",
      "JWT Authentication",
      "Role-Based Access Control",
    ],
  },
  {
    title: "AI & Programming",
    icon: Cpu,
    gradient: "from-[#7C3AED] to-[#06B6D4]",
    skills: [
      "Java",
      "Prompt Engineering",
      "LLMs",
      "AI-assisted Development",
    ],
  },
];

const SkillCategoryCard = ({ title, icon, gradient, skills, delay }) => {
  const IconComponent = icon;
  return (
    <Motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col"
    >
      <div className="flex items-center gap-3.5 mb-5">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300`}
        >
          <IconComponent size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {skills.length} skills
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/[0.08] hover:border-[#2563EB]/50 dark:hover:border-[#06B6D4]/50 hover:bg-blue-50 dark:hover:bg-[#2563EB]/15 transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </Motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-12 md:py-16 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#06B6D4] font-semibold mb-3">
              Technical Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Skills &amp; <span className="text-gradient">Technologies</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Full-stack engineering toolkit spanning frontend, backend,
              databases, DevOps practices, and AI-assisted development.
            </p>
          </Motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <SkillCategoryCard
                key={category.title}
                {...category}
                delay={index * 0.08}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
