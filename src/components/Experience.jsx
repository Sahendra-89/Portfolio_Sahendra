import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const ExperienceItem = ({ role, company, period, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="relative pl-8 pb-12 border-l border-slate-800 last:pb-0"
  >
    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-slate-900" />

    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
      <h3 className="text-xl font-bold text-white">{role}</h3>
      <div className="flex items-center gap-2 text-sm text-slate-400 mt-1 sm:mt-0">
        <Calendar size={14} />
        {period}
      </div>
    </div>

    <div className="text-blue-400 font-medium mb-3 flex items-center gap-2">
      <Briefcase size={16} />
      {company}
    </div>

    <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const Experience = () => {
  const experiences = [
    {
      role: "Full stack developer Intern ",
      company: "Britnnica overseas Pvt Ltd",
      period: "2025 - Present",
      description:
        "Leading a team of 5 developers in rebuilding the core product dashboard. Improved load times by 40% using Next.js and optimized state management. Implemented comprehensive unit testing coverage.",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-slate-400">My professional journey.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} {...exp} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
