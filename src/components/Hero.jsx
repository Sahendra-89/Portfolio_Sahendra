import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-3 py-1 mb-4 border border-blue-500/30 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium">
            Full Stack Developer
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Building digital <br /> experiences
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
            I craft accessible, pixel-perfect, and performant web applications
            with modern technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-lg font-medium transition-colors"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-12 flex gap-6 text-slate-400">
            <a
              href="https://github.com/Sahendra-89"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/sahendra-yadav-19a86823a"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:sahendra2976@gmail.com"
              className="hover:text-blue-400 transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        {/* Visual Content - Glassmorphism Abstract Shape */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:flex items-center justify-center"
        >
          <div className="relative w-96 h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl flex items-center justify-center rotate-6 hover:rotate-3 transition-transform duration-500">
              <div className="absolute inset-0 bg-grid-white/[0.05] rounded-2xl" />
              <div className="text-slate-200 font-mono text-sm p-6">
                <span className="text-blue-400">const</span>{" "}
                <span className="text-yellow-400">developer</span> = {"{"}{" "}
                <br />
                &nbsp;&nbsp;name:{" "}
                <span className="text-green-400">"Sahendra yadav"</span>,<br />
                &nbsp;&nbsp;skills: [
                <span className="text-green-400">"React"</span>,{" "}
                <span className="text-green-400">"Node"</span>],
                <br />
                &nbsp;&nbsp;hardWorker:{" "}
                <span className="text-blue-400">true</span>
                <br />
                {"}"};
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-24 h-24 bg-slate-800/80 backdrop-blur-md rounded-xl border border-slate-700 flex items-center justify-center shadow-xl"
            >
              <span className="text-4xl">⚛️</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-5 -left-5 w-20 h-20 bg-slate-800/80 backdrop-blur-md rounded-xl border border-slate-700 flex items-center justify-center shadow-xl"
            >
              <span className="font-bold text-blue-400 text-xl">TS</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
