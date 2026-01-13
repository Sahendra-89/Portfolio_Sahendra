import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/sahendra_.png';

const About = () => {
    return (
        <section id="about" className="py-20 bg-slate-950">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        {/* Profile Image */}
                        <div className="shrink-0">
                            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl relative">
                                <img src={profileImg} alt="Sahendra Yadav" className="w-full h-full object-cover" />
                            </div>
                        </div>

                        <div className="text-center md:text-left">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
                            <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                                I am a passionate software developer with a strong foundation in computer science and a love for solving complex problems.
                                With expertise in full-stack development, I enjoy building scalable applications that provide real value to users.
                            </p>
                            <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                                When I'm not coding, you can find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee while reading about system architecture.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
