import React from "react";
import { motion as Motion } from "framer-motion";
import {
  Globe,
  Layers,
  LayoutDashboard,
  Smartphone,
  Code2,
  Plug,
  Bot,
  Gauge,
} from "lucide-react";

const services = [
  {
    title: "Website Development",
    description:
      "Fast, responsive, SEO-friendly business websites and landing pages tailored for modern brands.",
    icon: Globe,
    gradient: "from-[#2563EB] to-[#06B6D4]",
  },
  {
    title: "MERN Stack Development",
    description:
      "End-to-end web applications powered by MongoDB, Express.js, React.js, Next.js, and Node.js.",
    icon: Layers,
    gradient: "from-[#2563EB] to-[#7C3AED]",
  },
  {
    title: "CRM Software Development",
    description:
      "Custom CRM platforms and admin dashboards built to streamline leads, operations, and team workflows.",
    icon: LayoutDashboard,
    gradient: "from-[#7C3AED] to-[#2563EB]",
  },
  {
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications with React Native featuring clean UI and reliable API integration.",
    icon: Smartphone,
    gradient: "from-[#06B6D4] to-[#2563EB]",
  },
  {
    title: "Custom Software Development",
    description:
      "Tailored full-stack software solutions engineered around your specific business requirements.",
    icon: Code2,
    gradient: "from-[#7C3AED] to-[#06B6D4]",
  },
  {
    title: "API Integration",
    description:
      "Secure REST API design, JWT authentication, role-based access control, and third-party service integrations.",
    icon: Plug,
    gradient: "from-[#2563EB] to-[#06B6D4]",
  },
  {
    title: "AI-powered Application Development",
    description:
      "Integrating LLMs, prompt engineering, and speech/text AI capabilities into practical web products.",
    icon: Bot,
    gradient: "from-[#7C3AED] to-[#2563EB]",
  },
  {
    title: "Website Maintenance & Optimization",
    description:
      "Performance tuning, database query optimization, bug fixing, and continuous CI/CD deployment support.",
    icon: Gauge,
    gradient: "from-[#06B6D4] to-[#7C3AED]",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-12 md:py-16 relative">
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
              What I Offer
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Services &amp; <span className="text-gradient">Solutions</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Complete digital solutions from responsive websites and mobile
              apps to CRM systems and AI-powered applications.
            </p>
          </Motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white shadow-lg mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#2563EB] dark:group-hover:text-[#06B6D4] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </Motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
