import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Folder, Link } from "lucide-react";

const ProjectCard = ({ title, description, tags, links, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all group"
  >
    {/* Image Placeholder */}
    <div className="h-48 bg-slate-800 relative overflow-hidden group-hover:bg-slate-700 transition-colors flex items-center justify-center">
      <Folder className="text-slate-600 group-hover:text-blue-500 transition-colors w-12 h-12" />
      {/* <img src={image} alt={title} className="w-full h-full object-cover" /> */}
    </div>

    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 mb-4 line-clamp-3 text-sm">{description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-2 py-1 bg-slate-800 text-blue-300 rounded border border-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        <a
          href={links.demo}
          className="flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors"
        >
          <ExternalLink size={16} />
        </a>
        <a
          href={links.github}
          className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          <Github size={16} /> Source Code
        </a>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce website",
      description:
        "Full-stack eCommerce website developed using MERN stack featuring authentication, product listings, shopping cart, order management, and secure payment processing.",
      tags: ["React", "Tailwind", "Node.js", "Express", "MongoDB", "Stripe"],
      links: {
        Link: "#",
        github: "https://github.com/Sahendra-89/Front-end-",
      },
    },
    {
      title: "Netflix Clone",
      description:
        "Full-stack Netflix clone featuring user authentication, movie streaming, admin dashboard, search, watchlist, and MySQL database integration.",
      tags: ["HTML", "CSS", "JavaScript", "AJAX", "SQL", "PHP"],
      links: {
        Link: "#",
        github: "https://github.com/Sahendra-89/NetFlix-Clone",
      },
    },
    {
      title: "Restorant UI/UX Design",
      description:
        "Modern restaurant user interface built using HTML, CSS, JavaScript, and React, featuring responsive design, interactive menus, and smooth navigation.",
      tags: ["React", "HTML", "CSS", "JavaScript", "UI/UX Design"],
      links: { Link: "#", github: "https://github.com/Sahendra-89/Restaurant" },
    },
    {
      title: "Crypto Portfolio Tracker",
      description:
        "Real-time cryptocurrency tracking application featuring interactive charts, price alerts, and portfolio performance analysis.",
      tags: ["Vue.js", "Chart.js", "Firebase", "CoinGecko API"],
      links: { demo: "#", github: "#" },
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A selection of my recent work building scalable web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
