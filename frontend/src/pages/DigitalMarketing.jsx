import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, MousePointerClick, Globe2, Mail, LineChart, Megaphone } from "lucide-react";

const services = [
  { icon: Search, title: "SEO & Content Strategy", desc: "Dominate search rankings with technical SEO, authority content, and backlink engineering." },
  { icon: MousePointerClick, title: "Performance PPC", desc: "Precision-targeted paid campaigns on Google, Meta, and LinkedIn that deliver measurable ROI." },
  { icon: Globe2, title: "Social Media", desc: "Platform-native creative campaigns that build communities and drive conversion." },
  { icon: Mail, title: "Email Marketing", desc: "Segmented, behaviorally-triggered campaigns with 25%+ open rates." },
  { icon: LineChart, title: "Conversion Optimization", desc: "A/B testing, heatmap analysis, and UX refinement that turns visitors into customers." },
  { icon: Megaphone, title: "Brand Strategy", desc: "Positioning, messaging, and identity systems that make your brand impossible to ignore." },
];

const metrics = [
  { label: "Average ROI", value: "180%", color: "#FF6B00" },
  { label: "Lead Growth", value: "+120%", color: "#FF9500" },
  { label: "Conversion Lift", value: "+45%", color: "#FFD000" },
  { label: "Client Retention", value: "95%", color: "#E63900" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: -65, scale: 0.96 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.68, ease: "easeOut" } },
};

export default function DigitalMarketing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="marketing" className="relative py-28 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,107,0,0.08)_0,transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
            Digital Marketing
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
            Growth{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
              by Design
            </span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/60 text-lg">
            We don't run campaigns. We engineer growth systems. Data-driven, creatively led, and relentlessly optimized for the metrics that move your business.
          </motion.p>
        </motion.div>

        {/* Metrics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {metrics.map((m) => (
            <motion.div
              key={m.label}
              variants={itemVariants}
              className="relative p-6 rounded-2xl border border-white/10 bg-white/5 text-center overflow-hidden group hover:border-primary/30 transition-all duration-300"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${m.color}, transparent)` }}
              />
              <div
                className="text-4xl font-extrabold mb-2"
                style={{ color: m.color, textShadow: `0 0 20px ${m.color}50` }}
              >
                {m.value}
              </div>
              <div className="text-white/50 text-sm">{m.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Services */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent hover:border-primary/30 hover:shadow-[0_0_40px_rgba(255,107,0,0.07)] transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <div className="w-6 h-6 text-primary">
                  {s.title === 'SEO & Content Strategy' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="searchGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.3s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.3s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <circle cx="11" cy="11" r="8" stroke="url(#searchGradient)">
                        <animate attributeName="stroke-dasharray" values="0 50;50 50" dur="2.5s" repeatCount="indefinite" />
                      </circle>
                      <path d="m21 21-4.35-4.35" stroke="url(#searchGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.8s" repeatCount="indefinite" />
                      </path>
                      <circle cx="11" cy="11" r="3" fill="url(#searchGradient)" opacity="0.3">
                        <animate attributeName="r" values="3;4;3" dur="2s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {s.title === 'Performance PPC' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="clickGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.1s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.1s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="clickGlow">
                          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" stroke="url(#clickGradient)" filter="url(#clickGlow)">
                        <animate attributeName="fill" values="none;url(#clickGradient);none" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="1" fill="url(#clickGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {s.title === 'Social Media' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="globeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.7s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.7s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <circle cx="12" cy="12" r="10" stroke="url(#globeGradient)">
                        <animate attributeName="stroke-dasharray" values="0 63;63 63" dur="3s" repeatCount="indefinite" />
                      </circle>
                      <line x1="2" y1="12" x2="22" y2="12" stroke="url(#globeGradient)">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
                      </line>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="url(#globeGradient)">
                        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite" />
                      </path>
                    </svg>
                  )}
                  {s.title === 'Email Marketing' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="mailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <rect x="2" y="4" width="20" height="16" rx="2" stroke="url(#mailGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.7s" repeatCount="indefinite" />
                      </rect>
                      <path d="m22 7-10 5L2 7" stroke="url(#mailGradient)">
                        <animate attributeName="stroke-dasharray" values="0 25;25 25" dur="2s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#mailGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="1.3s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {s.title === 'Conversion Optimization' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.2s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.2s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <line x1="18" y1="20" x2="18" y2="10" stroke="url(#chartGradient)">
                        <animate attributeName="y2" values="10;8;10" dur="1.8s" repeatCount="indefinite" />
                      </line>
                      <line x1="12" y1="20" x2="12" y2="4" stroke="url(#chartGradient)">
                        <animate attributeName="y2" values="4;2;4" dur="2.3s" repeatCount="indefinite" />
                      </line>
                      <line x1="6" y1="20" x2="6" y2="14" stroke="url(#chartGradient)">
                        <animate attributeName="y2" values="14;12;14" dur="1.6s" repeatCount="indefinite" />
                      </line>
                      <path d="M3 20 L21 20" stroke="url(#chartGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="18" cy="10" r="1" fill="url(#chartGradient)">
                        <animate attributeName="cy" values="10;8;10" dur="1.8s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="12" cy="4" r="1" fill="url(#chartGradient)">
                        <animate attributeName="cy" values="4;2;4" dur="2.3s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="6" cy="14" r="1" fill="url(#chartGradient)">
                        <animate attributeName="cy" values="14;12;14" dur="1.6s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {s.title === 'Brand Strategy' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="megaphoneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.6s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.6s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="megaphoneGlow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M3 11v6h4l6 6v-16l-6 6H3z" stroke="url(#megaphoneGradient)" filter="url(#megaphoneGlow)">
                        <animate attributeName="fill" values="none;url(#megaphoneGradient);none" dur="2s" repeatCount="indefinite" />
                      </path>
                      <path d="M17 11a5 5 0 0 1 0 6" stroke="url(#megaphoneGradient)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.4s" repeatCount="indefinite" />
                      </path>
                      <path d="M21 11a9 9 0 0 1 0 6" stroke="url(#megaphoneGradient)">
                        <animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" repeatCount="indefinite" />
                      </path>
                      <circle cx="3" cy="14" r="0.5" fill="url(#megaphoneGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="1.2s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
