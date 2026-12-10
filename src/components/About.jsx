import React from "react";
import { motion as Motion } from "framer-motion";
import { Code2, Server, Sparkles, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Frontend Craftsmanship",
    description:
      "Responsive, accessible interfaces built with React.js, Next.js, and React Native.",
    color: "text-[#2563EB] dark:text-[#06B6D4] bg-blue-500/10 border-blue-500/25",
  },
  {
    icon: Server,
    title: "Scalable Backend & APIs",
    description:
      "REST APIs, JWT authentication, role-based access control, and optimized MongoDB/SQL queries.",
    color: "text-[#7C3AED] dark:text-purple-400 bg-purple-500/10 border-purple-500/25",
  },
  {
    icon: Sparkles,
    title: "AI-Assisted Workflows",
    description:
      "Leveraging LLMs and prompt engineering to accelerate delivery and solve complex business problems.",
    color: "text-[#06B6D4] dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25",
  },
  {
    icon: ShieldCheck,
    title: "Production Delivery",
    description:
      "End-to-end ownership from requirements and architecture to CI/CD deployment and maintenance.",
    color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  },
];

const About = () => {
  return (
    <section id="about" className="py-12 md:py-16 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#06B6D4] font-semibold mb-3">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Turning complex ideas into{" "}
              <span className="text-gradient">scalable products</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Bio Narrative */}
            <div className="lg:col-span-6 glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between space-y-5">
              <div className="space-y-5 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                <p>
                  I am a MERN Full Stack Developer with 1+ year of experience
                  building and deploying modern web applications. I specialize
                  in React.js, Next.js, Node.js, Express.js, MongoDB and modern
                  backend technologies.
                </p>
                <p>
                  I have experience developing production applications, REST
                  APIs, authentication systems, responsive interfaces and
                  AI-assisted development workflows.
                </p>
                <p>
                  Alongside my full-time roles, I also work as a Freelance
                  Developer—partnering with businesses and clients to design,
                  build, and deploy custom websites, CRM dashboards, and
                  scalable digital products.
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200 dark:border-white/10 grid grid-cols-3 gap-4 text-center">
                <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/[0.04]">
                  <p className="font-display text-xl sm:text-2xl font-bold text-gradient">
                    1+ Yr
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Experience
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/[0.04]">
                  <p className="font-display text-xl sm:text-2xl font-bold text-gradient">
                    MERN
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Full Stack Focus
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/[0.04]">
                  <p className="font-display text-xl sm:text-2xl font-bold text-gradient">
                    1,000+
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Users Served
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Pillars */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              {pillars.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <Motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${item.color}`}
                      >
                        <IconComponent size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Motion.div>
                );
              })}
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default About;
