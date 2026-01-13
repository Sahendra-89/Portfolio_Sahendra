import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-slate-950">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
                    <div className="grid md:grid-cols-2">
                        {/* Contact Info */}
                        <div className="p-8 md:p-12 bg-blue-600 text-white flex flex-col justify-between">
                            <div>
                                <h2 className="text-3xl font-bold mb-6">Let's chat.</h2>
                                <p className="text-blue-100 mb-8 leading-relaxed">
                                    I'm currently open to new opportunities. Whether you have a
                                    question or just want to say hi, I'll try my best to get back
                                    to you!
                                </p>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <Mail className="text-blue-200" />
                                        <span>sahendra2976@gmail.com</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Phone className="text-blue-200" />
                                        <span>+91 9341660370</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <MapPin className="text-blue-200" />
                                        <span>Gurugram-Haryana ,India </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <a
                                    href="https://github.com/Sahendra-89"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <Github size={20} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/sahendra-yadav-19a86823a"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <Linkedin size={20} />
                                </a>
                                <a
                                    href="mailto:sahendra2976@gmail.com"
                                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <Mail size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="p-8 md:p-12">
                            <form
                                className="space-y-6"
                                action="https://formsubmit.co/sahendra2976@gmail.com"
                                method="POST"
                            >
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        rows="4"
                                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                        placeholder="Hello! I'd like to discuss..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all transform hover:-translate-y-1"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
