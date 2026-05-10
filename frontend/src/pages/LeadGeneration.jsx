import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Crosshair,
  BrainCircuit,
  Layers3,
  TrendingUp,
  Zap,
  Target,
  BarChart3,
  Users2,
  Flame,
  ChevronDown,
} from "lucide-react";
import '../components/marquee.css';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const pillars = [
  {
    icon: BrainCircuit,
    title: "NeuralScan™ Prospect Intelligence",
    desc: "Aventious-exclusive behavioral mapping engine that builds a 360° intent profile for every inbound visitor — before they even fill out a form. NeuralScan cross-references firmographic signals, engagement patterns, and digital footprint to rank each prospect's purchase readiness in real time.",
    accent: "#FF6B00",
  },
  {
    icon: Crosshair,
    title: "PrecisionFunnel Architecture",
    desc: "We engineer lead pipelines as interconnected systems, not isolated forms. Each touchpoint — landing page, chatbot, email sequence, retargeting — is calibrated to the buyer's exact stage. Zero wasted impressions. Every interaction moves the prospect one deliberate step closer to conversion.",
    accent: "#FF9500",
  },
  {
    icon: Layers3,
    title: "Omnichannel Lead Convergence",
    desc: "Capture qualified leads from every surface: organic search, paid channels, social discovery, referral networks, and direct outreach — all flowing into a unified Aventious pipeline. Deduplication, source attribution, and quality scoring happen automatically so your team only talks to people who matter.",
    accent: "#FFD000",
  },
  {
    icon: Flame,
    title: "HeatRank™ Lead Scoring",
    desc: "Not every lead is equal. HeatRank assigns a dynamic score built from 20+ key signals — time-on-page, content depth, return frequency, company size, tech stack, and engagement recency. Your team sees a live leaderboard of your hottest prospects, ranked and ready.",
    accent: "#E63900",
  },
  {
    icon: Zap,
    title: "Velocity Nurture Engine",
    desc: "Speed kills stalled pipelines. Aventious deploys automated nurture sequences that respond within 5 minutes of a qualifying action — personalized emails, SMS nudges, and AI chat follow-ups that feel human. Prospects stay warm while your team focuses on closing.",
    accent: "#FF6B00",
  },
  {
    icon: BarChart3,
    title: "PipelineProof™ Reporting",
    desc: "Every lead dollar is accountable. PipelineProof gives you live dashboards showing cost-per-qualified-lead, source-to-close ratios, funnel drop-off analysis, and revenue attribution — broken down by channel, campaign, segment, and rep. No vanity metrics. Only revenue reality.",
    accent: "#FF9500",
  },
];

const process = [
  { step: "01", title: "Signal Capture", desc: "Multi-surface lead detection across web, social, and search — capturing intent signals before competitors notice." },
  { step: "02", title: "Profile Build", desc: "NeuralScan™ auto-enriches every lead with firmographic, technographic, and behavioral data within milliseconds." },
  { step: "03", title: "HeatRank™ Score", desc: "Proprietary 40-signal scoring ranks each lead by revenue potential and conversion likelihood." },
  { step: "04", title: "Velocity Nurture", desc: "Automated, personalized sequences deploy instantly — keeping prospects engaged on their terms." },
  { step: "05", title: "Sales Handoff", desc: "Hot leads surface to your team with a full conversation history, score, and recommended first pitch." },
  { step: "06", title: "Close & Expand", desc: "Post-sale intelligence feeds back into the engine — every win makes the next pipeline smarter." },
];

const stats = [
  { value: "2.3×", label: "Average pipeline multiplier vs. baseline", color: "#FF6B00" },
  { value: "5min", label: "Median lead response time (Velocity Nurture™)", color: "#FF9500" },
  { value: "35%", label: "Reduction in cost-per-qualified-lead", color: "#FFD000" },
  { value: "1.8×", label: "Sales-qualified lead conversion lift", color: "#E63900" },
];

const faqs = [
  {
    q: "How quickly can Aventious activate a lead generation system for our business?",
    a: "For most organizations, core pipeline infrastructure — landing pages, lead capture, scoring, and nurture sequences — is live within 10 business days. Full NeuralScan™ calibration, which learns from your specific audience signals, typically reaches peak performance within the first 60 days of live traffic.",
  },
  {
    q: "Does Aventious handle lead generation for B2B, B2C, or both?",
    a: "Both. Aventious builds distinct pipeline architectures for B2B (long-cycle, multi-stakeholder, high-value) and B2C (high-volume, fast-cycle, behavior-driven) workflows. HeatRank™ scoring models are trained separately for each motion, so scoring thresholds, nurture cadences, and handoff triggers are always calibrated to the right buyer type.",
  },
  {
    q: "What makes Aventious lead generation different from standard marketing automation?",
    a: "Standard marketing automation moves contacts through pre-set sequences. Aventious uses real-time intent signals to dynamically reroute every lead through the path most likely to close. NeuralScan™ is not a rule engine — it's a live learning system that adapts to your audience's behavior, continuously improving scoring precision without manual intervention.",
  },
  {
    q: "Can Aventious lead pipeline integrate with our existing CRM?",
    a: "Yes. Aventious integrates natively with all major CRM platforms and supports custom API connections for proprietary systems. Lead records, scores, activity timelines, and source attribution transfer in real time — your team sees enriched, ranked leads inside the tools they already use.",
  },
  {
    q: "How does Aventious protect lead data privacy and compliance?",
    a: "All lead data processed through Aventious infrastructure is handled under strict data minimization principles. Consent capture, regional compliance routing (including GDPR, CCPA, and PDPA), and automated data-retention policies are built into every pipeline — ensuring legal defensibility without slowing the funnel.",
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className="border border-white/10 rounded-xl overflow-hidden hover:border-primary/30 transition-colors"
      initial={false}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left gap-4"
      >
        <span className="text-white font-medium text-base">{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <p className="px-6 pb-6 text-white/55 text-sm leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function LeadGeneration() {
  const ref = useRef(null);
  const processRef = useRef(null);
  const faqRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const processInView = useInView(processRef, { once: true, margin: "-100px" });
  const faqInView = useInView(faqRef, { once: true, margin: "-100px" });

  return (
    <section id="lead-gen" className="relative py-28 bg-black overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,107,0,0.08)_0,transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,50,0,0.05)_0,transparent_50%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
            Lead Generation
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
            Turn Signals Into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-400 to-orange-300">
              Revenue Pipelines
            </span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/60 text-lg leading-relaxed">
            Aventious doesn't hand you a list of names. We architect a living, self-improving revenue engine — capturing the right buyers at the exact moment they're ready to act, then accelerating them through a pipeline built for one outcome: conversion.
          </motion.p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-24"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={itemVariants}
              className="relative p-6 rounded-2xl border border-white/10 bg-white/[0.03] text-center overflow-hidden group hover:border-primary/30 transition-all duration-300"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${s.color}, transparent)` }}
              />
              <div
                className="text-4xl md:text-5xl font-extrabold mb-3 tabular-nums"
                style={{ color: s.color, textShadow: `0 0 30px ${s.color}60` }}
              >
                {s.value}
              </div>
              <div className="text-white/45 text-xs leading-snug">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Six Pillars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-28"
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="relative p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent hover:border-primary/30 hover:shadow-[0_0_40px_rgba(255,107,0,0.06)] transition-all duration-300 group overflow-hidden"
            >
              <div
                className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                style={{ background: p.accent }}
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 border transition-colors duration-300"
                style={{ background: `${p.accent}15`, borderColor: `${p.accent}30` }}
              >
                <div className="w-6 h-6" style={{ color: p.accent }}>
                  {p.title === 'NeuralScan™ Prospect Intelligence' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF6B00">
                            <animate attributeName="stop-color" values="#FF6B00;#FFD000;#FF6B00" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#FFD000">
                            <animate attributeName="stop-color" values="#FFD000;#FF6B00;#FFD000" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="neuralGlow">
                          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <circle cx="12" cy="12" r="3" stroke="url(#neuralGradient)" filter="url(#neuralGlow)">
                        <animate attributeName="r" values="3;4;3" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="8" cy="8" r="1" fill="url(#neuralGradient)">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="16" cy="8" r="1" fill="url(#neuralGradient)">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" begin="0.5s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="8" cy="16" r="1" fill="url(#neuralGradient)">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" begin="1s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="16" cy="16" r="1" fill="url(#neuralGradient)">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" begin="1.5s" repeatCount="indefinite" />
                      </circle>
                      <path d="M12 12 L8 8 M12 12 L16 8 M12 12 L8 16 M12 12 L16 16" stroke="url(#neuralGradient)" strokeWidth="1">
                        <animate attributeName="opacity" values="0.5;1;0.5" dur="1s" repeatCount="indefinite" />
                      </path>
                    </svg>
                  )}
                  {p.title === 'PrecisionFunnel Architecture' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="crosshairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF9500">
                            <animate attributeName="stop-color" values="#FF9500;#FF6B00;#FF9500" dur="2.2s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#FF6B00">
                            <animate attributeName="stop-color" values="#FF6B00;#FF9500;#FF6B00" dur="2.2s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <circle cx="12" cy="12" r="10" stroke="url(#crosshairGradient)">
                        <animate attributeName="stroke-dasharray" values="0 63;63 63" dur="3s" repeatCount="indefinite" />
                      </circle>
                      <line x1="22" x2="18" y1="12" y2="12" stroke="url(#crosshairGradient)">
                        <animate attributeName="x2" values="18;16;18" dur="1.5s" repeatCount="indefinite" />
                      </line>
                      <line x1="6" x2="2" y1="12" y2="12" stroke="url(#crosshairGradient)">
                        <animate attributeName="x1" values="6;8;6" dur="1.5s" repeatCount="indefinite" />
                      </line>
                      <line x1="12" x2="12" y1="6" y2="2" stroke="url(#crosshairGradient)">
                        <animate attributeName="y2" values="2;4;2" dur="1.5s" repeatCount="indefinite" />
                      </line>
                      <line x1="12" x2="12" y1="22" y2="18" stroke="url(#crosshairGradient)">
                        <animate attributeName="y1" values="22;20;22" dur="1.5s" repeatCount="indefinite" />
                      </line>
                      <circle cx="12" cy="12" r="1" fill="url(#crosshairGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {p.title === 'Omnichannel Lead Convergence' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="layersGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FFD000">
                            <animate attributeName="stop-color" values="#FFD000;#FF9500;#FFD000" dur="2.8s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#FF9500">
                            <animate attributeName="stop-color" values="#FF9500;#FFD000;#FF9500" dur="2.8s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <polygon points="12 2 2 7 12 12 22 7 12 2" stroke="url(#layersGradient)">
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 12 7"
                          to="360 12 7"
                          dur="10s"
                          repeatCount="indefinite"
                        />
                      </polygon>
                      <polygon points="2 17 12 22 22 17" stroke="url(#layersGradient)">
                        <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" />
                      </polygon>
                      <polygon points="2 12 12 17 22 12" stroke="url(#layersGradient)">
                        <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
                      </polygon>
                      <polygon points="2 7 12 12 22 7" stroke="url(#layersGradient)">
                        <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" begin="1.6s" repeatCount="indefinite" />
                      </polygon>
                    </svg>
                  )}
                  {p.title === 'HeatRank™ Lead Scoring' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="flameGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#E63900">
                            <animate attributeName="stop-color" values="#E63900;#FF6B00;#E63900" dur="2s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#FF6B00">
                            <animate attributeName="stop-color" values="#FF6B00;#E63900;#FF6B00" dur="2s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="flameGlow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M12 2C12 2 8 6 8 12C8 14 10 16 12 16C14 16 16 14 16 12C16 6 12 2 12 2Z" stroke="url(#flameGradient)" filter="url(#flameGlow)">
                        <animate attributeName="d" values="M12 2C12 2 8 6 8 12C8 14 10 16 12 16C14 16 16 14 16 12C16 6 12 2 12 2Z;M12 2C12 2 7 6 7 12C7 14 10 16 12 16C14 16 17 14 17 12C17 6 12 2 12 2Z;M12 2C12 2 8 6 8 12C8 14 10 16 12 16C14 16 16 14 16 12C16 6 12 2 12 2Z" dur="2s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="1" fill="url(#flameGradient)">
                        <animate attributeName="r" values="1;2;1" dur="1.5s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {p.title === 'Velocity Nurture Engine' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="zapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF6B00">
                            <animate attributeName="stop-color" values="#FF6B00;#FFD000;#FF6B00" dur="1.8s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#FFD000">
                            <animate attributeName="stop-color" values="#FFD000;#FF6B00;#FFD000" dur="1.8s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="zapGlow">
                          <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="url(#zapGradient)" filter="url(#zapGlow)">
                        <animate attributeName="stroke-width" values="2;4;2" dur="0.6s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
                      </polygon>
                      <circle cx="12" cy="12" r="0.5" fill="url(#zapGradient)">
                        <animate attributeName="r" values="0.5;1.5;0.5" dur="0.8s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {p.title === 'PipelineProof™ Reporting' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF9500">
                            <animate attributeName="stop-color" values="#FF9500;#FF6B00;#FF9500" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#FF6B00">
                            <animate attributeName="stop-color" values="#FF6B00;#FF9500;#FF6B00" dur="2.4s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <line x1="18" y1="20" x2="18" y2="10" stroke="url(#chartGradient)">
                        <animate attributeName="y2" values="10;8;10" dur="2s" repeatCount="indefinite" />
                      </line>
                      <line x1="12" y1="20" x2="12" y2="4" stroke="url(#chartGradient)">
                        <animate attributeName="y2" values="4;2;4" dur="2.5s" repeatCount="indefinite" />
                      </line>
                      <line x1="6" y1="20" x2="6" y2="14" stroke="url(#chartGradient)">
                        <animate attributeName="y2" values="14;12;14" dur="1.8s" repeatCount="indefinite" />
                      </line>
                      <path d="M3 20 L21 20" stroke="url(#chartGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="18" cy="10" r="1" fill="url(#chartGradient)">
                        <animate attributeName="cy" values="10;8;10" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="12" cy="4" r="1" fill="url(#chartGradient)">
                        <animate attributeName="cy" values="4;2;4" dur="2.5s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="6" cy="14" r="1" fill="url(#chartGradient)">
                        <animate attributeName="cy" values="14;12;14" dur="1.8s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-3 leading-snug">{p.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* The Aventious Lead Process */}
        <div ref={processRef} className="mb-28">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={processInView ? "visible" : "hidden"}
            className="text-center mb-14"
          >
            <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
              How It Works
            </motion.span>
            <motion.h3 variants={itemVariants} className="text-3xl md:text-5xl font-extrabold text-white mt-4 leading-tight">
              The Aventious{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
                Lead Lifecycle
              </span>
            </motion.h3>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={processInView ? "visible" : "hidden"}
            className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                variants={itemVariants}
                className="relative p-7 rounded-2xl border border-primary/50 bg-primary/8 hover:border-primary/60 hover:bg-primary/12 transition-all duration-300 group shadow-[0_0_30px_rgba(255,107,0,0.2)]"
              >
                <div className="flex items-start gap-5">
                  <div
                    className="text-5xl font-black leading-none select-none"
                    style={{
                      background: `linear-gradient(135deg, #FFD000, #FF6B00)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      opacity: 1,
                      transform: "scale(1.1)"
                    }}
                  >
                    {step.step}
                  </div>
                  <div>
                    <h4 className="text-primary font-semibold text-base mb-2 group-hover:text-primary/80 transition-colors" style={{transform: "scale(1.05)"}}>{step.title}</h4>
                    <p className="text-white/90 text-sm leading-relaxed" style={{transform: "translateY(-2px)"}}>{step.desc}</p>
                  </div>
                </div>
                {i < process.length - 1 && (
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 hidden lg:block" style={{opacity: 1, transform: "translateX(2px) translateY(-50%)"}}>
                    <div className="w-6 h-px bg-gradient-to-r from-primary/60 to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Visual CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={processInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative rounded-3xl border border-primary/20 overflow-hidden mb-28"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-orange-900/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(255,107,0,0.15),transparent_60%)]" />
          <div className="relative p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-primary" />
                <span className="text-primary text-sm font-semibold uppercase tracking-widest">Pipeline Audit — No Cost</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                Find out exactly where your leads are leaking — in 48 hours.
              </h3>
              <p className="text-white/55 text-base leading-relaxed">
                Aventious analysts will map your current lead flow, identify conversion gaps, and deliver a ranked action plan — no commitment required. Most clients find at least 3 revenue-recoverable bottlenecks they didn't know existed.
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 flex-shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-black text-lg bg-gradient-to-r from-primary to-amber-400 hover:from-amber-400 hover:to-primary transition-all duration-300 shadow-[0_0_30px_rgba(255,107,0,0.4)] hover:shadow-[0_0_50px_rgba(255,107,0,0.6)]"
              >
                <Zap className="w-5 h-5" />
                Request Pipeline Audit
              </a>
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <Users2 className="w-3 h-3" />
                <span>Limited spots available each month</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FAQ */}
        <div ref={faqRef}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={faqInView ? "visible" : "hidden"}
            className="text-center mb-12"
          >
            <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
              Common Questions
            </motion.span>
            <motion.h3 variants={itemVariants} className="text-3xl md:text-4xl font-extrabold text-white mt-4">
              Lead Generation{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">FAQ</span>
            </motion.h3>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={faqInView ? "visible" : "hidden"}
            className="max-w-3xl mx-auto space-y-3"
          >
            {faqs.map((f) => (
              <motion.div key={f.q} variants={itemVariants}>
                <FaqItem q={f.q} a={f.a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
