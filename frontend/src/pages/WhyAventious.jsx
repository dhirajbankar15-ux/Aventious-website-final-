import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, Clock, HeartHandshake, Globe2, BadgeCheck, TrendingUp } from "lucide-react";
import AnimatedCounter from "../components/AnimatedCounter";
import '../components/marquee.css';

const differentiators = [
  { icon: Rocket,         title: "Frontier Technology",      desc: "We don't follow trends — we set them. Our team works at the cutting edge of AI, cloud, and software architecture." },
  { icon: HeartHandshake, title: "Client-First Partnership", desc: "Your success is our KPI. Dedicated account managers, transparent reporting, and weekly strategy calls." },
  { icon: Clock,          title: "Full Lifecycle Support",   desc: "From concept to launch to scale. We stay with you — not just until delivery, but until you're winning." },
  { icon: Globe2,         title: "Global Delivery",          desc: "Teams across 3 continents, 12 time zones. Round-the-clock development with senior engineers on every project." },
  { icon: BadgeCheck,     title: "Enterprise-Grade Quality", desc: "Security audits, performance benchmarks, and code reviews on every engagement. No shortcuts." },
  { icon: TrendingUp,     title: "Measurable Results",       desc: "Every engagement has defined KPIs, reported monthly. If we don't hit targets, we keep working until we do." },
];

const numbers = [
  { val: "50+",  label: "Happy Clients" },
  { val: "5",    label: "Years in Business" },
  { val: "95%",  label: "Client Retention"   },
  { val: "12",   label: "Expert Team Members" },
];

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const itemVariants = {
  hidden: { opacity: 0, x: -55, rotateY: -3 },
  visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

export default function WhyAventious() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-28 overflow-hidden" style={{ background: "linear-gradient(180deg, #000 0%, #080400 50%, #000 100%)" }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.1)_0,transparent_70%)]" />
      <div className="separator-glow absolute top-0 left-0 right-0" />

      <div ref={ref} className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="max-w-3xl mb-20">
          <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
            Why Aventious
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
            We{"'re"} Not a Vendor.{" "}
            <span className="text-shimmer">We{"'re"}re Your Edge.</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/60 text-lg">
            In a market of vendors, we operate as partners. Our obsession with outcomes over outputs is what makes Aventious different — and what makes our clients leaders in their industries.
          </motion.p>
        </motion.div>

        {/* Animated number counters */}
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {numbers.map((n, i) => (
            <motion.div
              key={n.label}
              variants={itemVariants}
              whileHover={{ scale: 1.07, y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="card-glow text-center p-6 rounded-2xl border border-white/10 bg-primary/5 group cursor-default"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-primary to-amber-400">
                <AnimatedCounter value={n.val} duration={2 + i * 0.15} />
              </div>
              <div className="text-white/50 text-sm mt-2">{n.label}</div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                <div className="animate-shimmer absolute inset-0 rounded-2xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Differentiator cards */}
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((d, i) => (
            <motion.div
              key={d.title}
              variants={itemVariants}
              whileHover={{ scale: 1.03, rotateY: 3, rotateX: -1 }}
              style={{ transformStyle: "preserve-3d", perspective: 800 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
              className="card-glow p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent group cursor-default hover:border-primary/30 hover:shadow-[0_0_60px_rgba(255,107,0,0.1)] transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <div className="w-6 h-6 text-primary">
                  {d.title === 'Frontier Technology' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.7s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.7s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="rocketGlow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M4.5 16.5c-1.5 1.5-1.5 4.5 0 6s4.5 1.5 6 0l10-10-6-6-10 10z" stroke="url(#rocketGradient)" filter="url(#rocketGlow)">
                        <animate attributeName="fill" values="none;url(#rocketGradient);none" dur="2s" repeatCount="indefinite" />
                      </path>
                      <path d="m13.5 6.5 4 4" stroke="url(#rocketGradient)" filter="url(#rocketGlow)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <path d="M16 16l4 4" stroke="url(#rocketGradient)" filter="url(#rocketGlow)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.8s" repeatCount="indefinite" />
                      </path>
                      <path d="M8 12l4 4" stroke="url(#rocketGradient)" filter="url(#rocketGlow)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#rocketGradient)">
                        <animate attributeName="r" values="0.5;1.2;0.5" dur="1.2s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {d.title === 'Client-First Partnership' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="heartGlow">
                          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" stroke="url(#heartGradient)" filter="url(#heartGlow)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="2.1s" repeatCount="indefinite" />
                      </path>
                      <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" stroke="url(#heartGradient)" filter="url(#heartGlow)">
                        <animate attributeName="opacity" values="0.5;1;0.5" dur="1.7s" repeatCount="indefinite" />
                      </path>
                      <path d="m18 15-2-2" stroke="url(#heartGradient)" filter="url(#heartGlow)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.4s" repeatCount="indefinite" />
                      </path>
                      <path d="m15 18-2-2" stroke="url(#heartGradient)" filter="url(#heartGlow)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.4s" begin="0.7s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#heartGradient)">
                        <animate attributeName="r" values="0.5;1.5;0.5" dur="1.3s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {d.title === 'Full Lifecycle Support' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="clockGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.8s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.8s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <circle cx="12" cy="12" r="10" stroke="url(#clockGradient)">
                        <animate attributeName="stroke-dasharray" values="0 63;63 63" dur="3s" repeatCount="indefinite" />
                      </circle>
                      <polyline points="12 6 12 12 16 14" stroke="url(#clockGradient)">
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 12 12"
                          to="360 12 12"
                          dur="4s"
                          repeatCount="indefinite"
                        />
                      </polyline>
                      <circle cx="12" cy="12" r="1" fill="url(#clockGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1.5s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {d.title === 'Global Delivery' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="globeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.6s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.6s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <circle cx="12" cy="12" r="10" stroke="url(#globeGradient)">
                        <animate attributeName="stroke-dasharray" values="0 63;63 63" dur="3.2s" repeatCount="indefinite" />
                      </circle>
                      <line x1="2" y1="12" x2="22" y2="12" stroke="url(#globeGradient)">
                        <animate attributeName="opacity" values="0.4;1;0.4" dur="2.1s" repeatCount="indefinite" />
                      </line>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="url(#globeGradient)">
                        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="5" r="0.5" fill="url(#globeGradient)">
                        <animate attributeName="cy" values="5;19;5" dur="4s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {d.title === 'Enterprise-Grade Quality' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="badgeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="badgeGlow">
                          <feGaussianBlur stdDeviation="1.8" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="url(#badgeGradient)" filter="url(#badgeGlow)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="2.3s" repeatCount="indefinite" />
                      </path>
                      <path d="M12 8v4l3 1" stroke="url(#badgeGradient)" filter="url(#badgeGlow)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.6s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#badgeGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="1.4s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {d.title === 'Measurable Results' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="trendingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.9s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.9s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <polyline points="22 12 18 12 15 15 11 11 7 13 4 8 2 12" stroke="url(#trendingGradient)">
                        <animate attributeName="stroke-dasharray" values="0 100;100 100" dur="2.2s" repeatCount="indefinite" />
                      </polyline>
                      <polyline points="22 12 18 12 15 15 11 11 7 13 4 8 2 12" stroke="url(#trendingGradient)" opacity="0.3">
                        <animateTransform
                          attributeName="transform"
                          type="translate"
                          values="0,0; 2,2; 0,0"
                          dur="3s"
                          repeatCount="indefinite"
                        />
                      </polyline>
                      <circle cx="22" cy="12" r="1" fill="url(#trendingGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1.1s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">{d.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
