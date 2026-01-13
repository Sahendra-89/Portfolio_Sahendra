import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Layout, Settings, Terminal, Cpu } from "lucide-react";

const SkillCategory = ({ title, icon: Icon, skills, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-colors"
  >
    <div className="flex items-center gap-3 mb-4 text-blue-400">
      <Icon size={24} />
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const customSkills = [
    {
      title: "Frontend",
      icon: Layout,
      skills: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Next.js",
        "Redux",
        "HTML5/CSS3",
      ],
    },
    {
      title: "Backend",
      icon: Database,
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
    },
    {
      title: "DevOps & Tools",
      icon: Settings,
      skills: ["Git", "GitHub"],
    },
    {
      title: "Other",
      icon: Terminal,
      skills: [
        "System Design",
        "Technical Writing",
        "Performance Optimization",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical Skills
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolset for building modern, scalable web
            applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {customSkills.map((category, index) => (
            <SkillCategory
              key={category.title}
              {...category}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
