import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cloud, Zap, BarChart3, Link2, Shield, RefreshCw } from "lucide-react";
import AnimatedCounter from "../components/AnimatedCounter";
import '../components/marquee.css';

const features = [
  { icon: Cloud, title: "Cloud-Native Infrastructure", desc: "Multi-region deployment, auto-scaling, and 99.9% uptime SLAs built for growing businesses." },
  { icon: Zap, title: "Automated Workflows", desc: "Trigger-based automations that eliminate manual tasks and connect your key business systems." },
  { icon: BarChart3, title: "Real-Time Analytics", desc: "Live dashboards and AI-powered insights that surface metrics that drive your business decisions." },
  { icon: Link2, title: "Deep API Integrations", desc: "Native connectors to 50+ business tools. Zapier, Slack, Salesforce, and essential platforms." },
  { icon: Shield, title: "Enterprise Security", desc: "GDPR-ready, SSO/SAML, and role-based access control to keep your data secure." },
  { icon: RefreshCw, title: "White-Label Solutions", desc: "Deploy under your own brand. Customization of domain, UI, and core workflows." },
];

const stats = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "50+", label: "Integrations" },
  { value: "50+", label: "Happy Clients" },
  { value: "15ms", label: "Avg API Latency" },
];

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const headingVariants = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function SaasSolutions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="saas" className="relative py-28 bg-black overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,107,0,0.08)_0,transparent_60%)]" />
      <div className="separator-glow absolute top-0 left-0 right-0" />
      <div className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-[100px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-64 h-64 rounded-full bg-amber-500/5 blur-[80px] animate-float pointer-events-none" style={{ animationDelay: "2s" }} />

      <div ref={ref} className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="max-w-3xl mb-20">
          <motion.span variants={headingVariants} className="text-primary text-sm font-semibold uppercase tracking-widest block">SaaS Solutions</motion.span>
          <motion.h2 variants={headingVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
            Software as a Service,{" "}
            <span className="text-shimmer">Elevated</span>
          </motion.h2>
          <motion.p variants={headingVariants} className="text-white/60 text-lg">
            Aventious designs and deploys cloud-native SaaS platforms that scale with your ambition. From MVP to global enterprise — we architect for the long game.
          </motion.p>
        </motion.div>

        {/* Animated stat counters */}
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.06, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="card-glow p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm text-center group cursor-default"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-primary to-amber-400">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="text-white/50 text-sm mt-2">{stat.label}</div>
              {/* Shimmer sweep on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                <div className="animate-shimmer absolute inset-0 rounded-2xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature cards */}
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ scale: 1.03, rotateY: 3, rotateX: -1 }}
              style={{ transformStyle: "preserve-3d", perspective: 800 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
              className="card-glow p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent group cursor-default hover:border-primary/30 hover:shadow-[0_0_60px_rgba(255,107,0,0.12)] transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <div className="w-6 h-6 text-primary">
                  {feature.title === 'Cloud-Native Infrastructure' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.8s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.8s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="cloudGlow">
                          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" stroke="url(#cloudGradient)" filter="url(#cloudGlow)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="2s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="14" r="1" fill="url(#cloudGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1.5s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="8" cy="12" r="0.5" fill="url(#cloudGradient)">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="16" cy="12" r="0.5" fill="url(#cloudGradient)">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {feature.title === 'Automated Workflows' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="zapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.1s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.1s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="zapGlow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="url(#zapGradient)" filter="url(#zapGlow)">
                        <animate attributeName="stroke-width" values="2;4;2" dur="0.8s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.2s" repeatCount="indefinite" />
                      </polygon>
                      <circle cx="12" cy="12" r="0.5" fill="url(#zapGradient)">
                        <animate attributeName="r" values="0.5;1.5;0.5" dur="1s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {feature.title === 'Real-Time Analytics' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="analyticsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <line x1="18" y1="20" x2="18" y2="10" stroke="url(#analyticsGradient)">
                        <animate attributeName="y2" values="10;8;10" dur="1.6s" repeatCount="indefinite" />
                      </line>
                      <line x1="12" y1="20" x2="12" y2="4" stroke="url(#analyticsGradient)">
                        <animate attributeName="y2" values="4;2;4" dur="2.1s" repeatCount="indefinite" />
                      </line>
                      <line x1="6" y1="20" x2="6" y2="14" stroke="url(#analyticsGradient)">
                        <animate attributeName="y2" values="14;12;14" dur="1.4s" repeatCount="indefinite" />
                      </line>
                      <path d="M3 20 L21 20" stroke="url(#analyticsGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.8s" repeatCount="indefinite" />
                      </path>
                      <circle cx="18" cy="10" r="1" fill="url(#analyticsGradient)">
                        <animate attributeName="cy" values="10;8;10" dur="1.6s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="12" cy="4" r="1" fill="url(#analyticsGradient)">
                        <animate attributeName="cy" values="4;2;4" dur="2.1s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="6" cy="14" r="1" fill="url(#analyticsGradient)">
                        <animate attributeName="cy" values="14;12;14" dur="1.4s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {feature.title === 'Deep API Integrations' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="linkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.6s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.6s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="url(#linkGradient)">
                        <animate attributeName="stroke-dasharray" values="0 30;30 30" dur="2.5s" repeatCount="indefinite" />
                      </path>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="url(#linkGradient)">
                        <animate attributeName="stroke-dasharray" values="0 30;30 30" dur="2.5s" begin="1.2s" repeatCount="indefinite" />
                      </path>
                      <circle cx="10" cy="13" r="0.5" fill="url(#linkGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="1.3s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="14" cy="11" r="0.5" fill="url(#linkGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="1.3s" begin="0.6s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {feature.title === 'Enterprise Security' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.3s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.3s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="shieldGlow">
                          <feGaussianBlur stdDeviation="1.8" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" stroke="url(#shieldGradient)" filter="url(#shieldGlow)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="2.2s" repeatCount="indefinite" />
                      </path>
                      <path d="M12 8v4l3 1" stroke="url(#shieldGradient)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#shieldGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {feature.title === 'White-Label Solutions' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="refreshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="refreshGlow">
                          <feGaussianBlur stdDeviation="1.2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M1 4v6h6" stroke="url(#refreshGradient)" filter="url(#refreshGlow)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.7s" repeatCount="indefinite" />
                      </path>
                      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" stroke="url(#refreshGradient)" filter="url(#refreshGlow)">
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 12 12"
                          to="360 12 12"
                          dur="4s"
                          repeatCount="indefinite"
                        />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#refreshGradient)">
                        <animate attributeName="r" values="0.5;1.2;0.5" dur="2s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
