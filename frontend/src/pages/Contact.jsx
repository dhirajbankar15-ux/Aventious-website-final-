import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Send, ArrowRight } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const contactInfo = [
  { icon: Mail, label: "hr@aventious.com", href: "mailto:hr@aventious.com" },
];

const services = [
  "SaaS Development",
  "Other",
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedService, setSelectedService] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      company: formData.get('company'),
      service: selectedService,
      message: formData.get('message')
    };

    try {
      const response = await fetch('http://localhost:3001/api/admin/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert('Failed to submit form. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form. Please try again.');
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.1)_0,transparent_65%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2"
          >
            <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
              Get in Touch
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
              Start Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
                Transformation
              </span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-white/60 text-lg mb-10">
              Every great product started with a single conversation. Tell us what you're building — we'll show you what's possible.
            </motion.p>

            {/* Social Media Links */}
            <motion.div variants={itemVariants} className="flex space-x-4">
              <a href="https://x.com/aventious" className="text-white/60 hover:text-primary transition-colors" aria-label="X">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://linkedin.com/company/aventious" className="text-white/60 hover:text-primary transition-colors" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-linkedin">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="https://github.com/aventious" className="text-white/60 hover:text-primary transition-colors" aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-github">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>
              <a href="mailto:hr@aventious.com" className="text-white/60 hover:text-primary transition-colors" aria-label="Email">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-mail">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </a>
            </motion.div>

            <motion.div variants={containerVariants} className="space-y-5 mb-12">
              {contactInfo.map((c, index) => (
                <motion.a
                  key={c.label}
                  variants={itemVariants}
                  href={c.href}
                  className={`flex items-center gap-4 group ${c.label === "hr@aventious.com" ? "mt-8" : ""}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <c.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white/70 group-hover:text-white transition-colors">{c.label}</span>
                </motion.a>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="p-6 rounded-2xl border border-primary/20 bg-primary/5">
              <div className="text-white font-semibold mb-2">Ready for a live demo?</div>
              <p className="text-white/50 text-sm mb-4">Schedule a 30-minute walkthrough of any Aventious product. No sales pitch — just real product, real questions.</p>
              <a
                href="https://chat.aventious.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all"
              >
                Book a demo session <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2"
          >
            <motion.div
              variants={itemVariants}
              className="p-8 md:p-10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-5">
                    <Send className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-3">Message Sent</h3>
                  <p className="text-white/60">We'll be in touch within 2 business hours. We take response times seriously.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-widest">First Name</label>
                      <input
                        required
                        name="firstName"
                        type="text"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                        placeholder="Alex"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-widest">Last Name</label>
                      <input
                        required
                        name="lastName"
                        type="text"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                        placeholder="Chen"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-widest">Business Email</label>
                    <input
                      required
                      name="email"
                      type="email"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                      placeholder="alex@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-widest">Company</label>
                    <input
                      name="company"
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                      placeholder="Company Inc."
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-widest">Service of Interest</label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSelectedService(s)}
                          className={`px-3 py-1.5 rounded-full text-xs border transition-all duration-200 ${
                            selectedService === s
                              ? "bg-primary/20 border-primary/50 text-primary"
                              : "bg-transparent border-white/10 text-white/50 hover:border-white/30"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-widest">Tell Us About Your Project</label>
                    <textarea
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors text-sm resize-none"
                      placeholder="What are you building? What's the challenge? What does success look like?"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-amber-500 text-black font-bold text-sm shadow-[0_0_30px_rgba(255,107,0,0.4)] hover:shadow-[0_0_50px_rgba(255,107,0,0.7)] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer - Only show on Contact page */}
      <div className="container mx-auto px-4 md:px-6 mt-24 pt-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/30 text-sm">© 2026 Aventious. All rights reserved.</div>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="text-white/30 text-sm hover:text-white/60 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
