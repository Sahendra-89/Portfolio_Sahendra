import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const projectTypes = [
  "Website Development",
  "MERN Stack Development",
  "CRM Software & Dashboard",
  "Mobile App Development",
  "AI-powered Application",
  "API Integration / Maintenance",
  "Other",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  projectType: "Website Development",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (
      formData.phone.trim() &&
      !/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())
    ) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: "loading", message: "" });

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/sahendra2976@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim() || "Not provided",
            subject: formData.subject.trim(),
            projectType: formData.projectType,
            message: formData.message.trim(),
            _subject: `Portfolio Inquiry: ${formData.subject.trim()}`,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your message has been sent successfully. I will get back to you soon.",
      });
      setFormData(initialForm);
    } catch {
      setStatus({
        type: "error",
        message:
          "Unable to send message right now. Please try again or reach out via WhatsApp or Email directly.",
      });
    }
  };

  return (
    <section id="contact" className="py-12 md:py-16 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#06B6D4] font-semibold mb-3">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Let&apos;s Build Something{" "}
              <span className="text-gradient">Amazing Together</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Have a project in mind? Let&apos;s discuss how I can help
              transform your ideas into digital solutions.
            </p>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl overflow-hidden grid lg:grid-cols-12"
          >
            {/* Left Info Panel */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                  Contact Information
                </h3>
                <p className="text-blue-100/90 text-sm sm:text-base mb-8 leading-relaxed">
                  Available for full-stack roles, freelance web &amp; CRM
                  projects, and technical collaborations.
                </p>

                <div className="space-y-5">
                  <a
                    href="mailto:sahendra2976@gmail.com"
                    className="flex items-center gap-3.5 text-sm sm:text-base text-white/95 hover:text-white group transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 group-hover:bg-white/25 transition-colors">
                      <Mail size={18} />
                    </div>
                    <span className="break-all">sahendra2976@gmail.com</span>
                  </a>

                  <a
                    href="tel:+919341660370"
                    className="flex items-center gap-3.5 text-sm sm:text-base text-white/95 hover:text-white group transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 group-hover:bg-white/25 transition-colors">
                      <Phone size={18} />
                    </div>
                    <span>+91 9341660370</span>
                  </a>

                  <div className="flex items-center gap-3.5 text-sm sm:text-base text-white/95">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MapPin size={18} />
                    </div>
                    <span>Noida / Gurugram, India</span>
                  </div>
                </div>

                {/* Direct WhatsApp CTA */}
                <div className="mt-8">
                  <a
                    href="https://wa.me/919341660370"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold shadow-lg shadow-emerald-950/25 transition-all hover:-translate-y-0.5"
                  >
                    <MessageCircle size={19} />
                    WhatsApp Contact
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-3 mt-10 pt-6 border-t border-white/15">
                <a
                  href="https://github.com/Sahendra-89"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 bg-white/10 rounded-xl hover:bg-white/25 hover:-translate-y-0.5 transition-all"
                >
                  <Github size={19} />
                </a>
                <a
                  href="https://www.linkedin.com/in/sahendra-yadav-19a86823a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 bg-white/10 rounded-xl hover:bg-white/25 hover:-translate-y-0.5 transition-all"
                >
                  <Linkedin size={19} />
                </a>
                <a
                  href="mailto:sahendra2976@gmail.com"
                  aria-label="Email"
                  className="p-2.5 bg-white/10 rounded-xl hover:bg-white/25 hover:-translate-y-0.5 transition-all"
                >
                  <Mail size={19} />
                </a>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="lg:col-span-7 p-6 sm:p-10">
              <form
                onSubmit={handleSubmit}
                noValidate
                action="https://formsubmit.co/sahendra2976@gmail.com"
                method="POST"
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Sahendra Kumar"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#2563EB] dark:focus:border-[#06B6D4] focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#2563EB] dark:focus:border-[#06B6D4] focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-500">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#2563EB] dark:focus:border-[#06B6D4] focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB] dark:focus:border-[#06B6D4] focus:ring-2 focus:ring-blue-500/20 transition-all"
                    >
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Subject <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry / Hiring discussion"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#2563EB] dark:focus:border-[#06B6D4] focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-500">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your goals, timeline, and requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#2563EB] dark:focus:border-[#06B6D4] focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status Feedback */}
                {status.type === "success" && (
                  <div className="flex items-start gap-2.5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm">
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === "error" && (
                  <div className="flex items-start gap-2.5 p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm">
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status.type === "loading"}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold btn-gradient disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status.type === "loading" ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={17} />
                        Send Message
                      </>
                    )}
                  </button>

                  <a
                    href="https://wa.me/919341660370"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-all"
                  >
                    <MessageCircle size={18} />
                    WhatsApp Contact
                  </a>
                </div>
              </form>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
