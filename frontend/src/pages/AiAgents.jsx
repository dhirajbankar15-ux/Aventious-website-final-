import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, Brain, MessageSquare, Database, TrendingUp, Cpu } from "lucide-react";
import '../components/marquee.css';

const capabilities = [
  {
    icon: MessageSquare,
    title: "Conversational AI Bots",
    desc: "NLP-powered agents that handle customer queries, lead qualification, and support tickets with human-like precision.",
  },
  {
    icon: Brain,
    title: "Intelligent Automation",
    desc: "AI that learns your workflows and takes autonomous action — scheduling, data entry, approvals, and escalation.",
  },
  {
    icon: Database,
    title: "Document Intelligence",
    desc: "Extract, classify, and process documents at scale. Contracts, invoices, reports — handled in seconds.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    desc: "Forecast demand, churn risk, and revenue trends using models trained on your proprietary data.",
  },
  {
    icon: Cpu,
    title: "Agentic Workflows",
    desc: "Multi-agent systems that collaborate, hand off tasks, and self-correct — running entire business processes autonomously.",
  },
  {
    icon: Bot,
    title: "Voice AI Agents",
    desc: "Deploy voice-enabled AI for call centers, IVR replacement, and real-time speech analytics.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 80, scale: 0.97 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function AiAgents() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ai-agents" className="relative py-28 overflow-hidden" style={{ background: "linear-gradient(180deg, #000 0%, #0a0400 50%, #000 100%)" }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,149,0,0.1)_0,transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

      {/* Neural network visual background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-primary/30"
            style={{
              width: `${(i + 1) * 120}px`,
              height: `${(i + 1) * 120}px`,
              top: "50%",
              left: "80%",
              transform: "translate(-50%, -50%)",
            }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div ref={ref} className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2"
          >
            <motion.span variants={itemVariants} className="text-shimmer text-sm font-semibold uppercase tracking-widest">
              AI Bot Agents
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
              Intelligence That{" "}
              <span className="text-shimmer">
                Works For You
              </span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-white/60 text-lg mb-8">
              We build AI agents that don't just answer questions — they act. From customer service to back-office automation, our systems operate 24/7 with the precision of your best employee.
            </motion.p>

            {/* Bot conversation mockup */}
            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 space-y-4"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-white/30 text-xs font-mono">ai-agent-v3</span>
              </div>
              {[
                { role: "user", msg: "Can you check my order status and estimate delivery?" },
                { role: "bot", msg: "Order #AV-8821 dispatched 2 hours ago. Estimated delivery: Thursday 2–4pm. I've notified logistics team to prioritize." },
                { role: "user", msg: "Please reschedule if I'm not home." },
                { role: "bot", msg: "Done. Rescheduled to Friday 10am–12pm. Confirmation sent to your email." },
              ].map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: m.role === "user" ? 20 : -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.3 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                      m.role === "user"
                        ? "bg-primary/20 text-white border border-primary/30 rounded-br-none"
                        : "bg-white/10 text-white/80 border border-white/10 rounded-bl-none"
                    }`}
                  >
                    {m.msg}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right capabilities */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-5 content-start"
          >
            {capabilities.map((cap) => (
              <motion.div
                key={cap.title}
                variants={itemVariants}
                whileHover={{ scale: 1.03 }}
                className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-amber-500/30 hover:shadow-[0_0_30px_rgba(255,149,0,0.08)] transition-all duration-300 group"
              >
                <div className="w-6 h-6 text-amber-400 mb-3 group-hover:text-primary transition-colors">
                  {cap.title === 'Conversational AI Bots' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="messageGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="url(#messageGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="9" cy="10" r="1" fill="url(#messageGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="15" cy="10" r="1" fill="url(#messageGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1s" begin="0.3s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {cap.title === 'Intelligent Automation' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.5s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="brainGlow">
                          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-3.003 3.875A3 3 0 1 0 9 13h.01a3 3 0 1 0 3.003-3.875A3 3 0 1 0 12 5z" stroke="url(#brainGradient)" filter="url(#brainGlow)">
                        <animate attributeName="stroke-dasharray" values="0 100;100 100" dur="3s" repeatCount="indefinite" />
                      </path>
                      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 3.003 3.875A3 3 0 1 1 15 13h-.01a3 3 0 1 1-3.003-3.875A3 3 0 1 1 12 5z" stroke="url(#brainGradient)" filter="url(#brainGlow)">
                        <animate attributeName="stroke-dasharray" values="0 100;100 100" dur="3s" begin="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="1" fill="url(#brainGradient)">
                        <animate attributeName="r" values="1;2;1" dur="2s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {cap.title === 'Document Intelligence' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="databaseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.2s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.2s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <ellipse cx="12" cy="5" rx="9" ry="3" stroke="url(#databaseGradient)">
                        <animate attributeName="ry" values="3;3.5;3" dur="2s" repeatCount="indefinite" />
                      </ellipse>
                      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" stroke="url(#databaseGradient)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" stroke="url(#databaseGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="2.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#databaseGradient)">
                        <animate attributeName="cy" values="8;16;8" dur="3s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {cap.title === 'Predictive Analytics' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="trendingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="1.8s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="1.8s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <polyline points="22 12 18 12 15 15 11 11 7 13 4 8 2 12" stroke="url(#trendingGradient)">
                        <animate attributeName="stroke-dasharray" values="0 100;100 100" dur="2s" repeatCount="indefinite" />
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
                        <animate attributeName="r" values="1;1.5;1" dur="1s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {cap.title === 'Agentic Workflows' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="cpuGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.3s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.3s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" stroke="url(#cpuGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.8s" repeatCount="indefinite" />
                      </rect>
                      <rect x="9" y="9" width="6" height="6" stroke="url(#cpuGradient)">
                        <animate attributeName="opacity" values="0.5;1;0.5" dur="1.2s" repeatCount="indefinite" />
                      </rect>
                      <line x1="9" y1="1" x2="9" y2="4" stroke="url(#cpuGradient)">
                        <animate attributeName="y2" values="4;3;4" dur="0.8s" repeatCount="indefinite" />
                      </line>
                      <line x1="15" y1="1" x2="15" y2="4" stroke="url(#cpuGradient)">
                        <animate attributeName="y2" values="4;3;4" dur="0.8s" begin="0.4s" repeatCount="indefinite" />
                      </line>
                      <line x1="9" y1="20" x2="9" y2="23" stroke="url(#cpuGradient)">
                        <animate attributeName="y1" values="20;21;20" dur="0.8s" begin="0.8s" repeatCount="indefinite" />
                      </line>
                      <line x1="15" y1="20" x2="15" y2="23" stroke="url(#cpuGradient)">
                        <animate attributeName="y1" values="20;21;20" dur="0.8s" begin="1.2s" repeatCount="indefinite" />
                      </line>
                      <line x1="20" y1="9" x2="23" y2="9" stroke="url(#cpuGradient)">
                        <animate attributeName="x1" values="20;21;20" dur="0.8s" begin="1.6s" repeatCount="indefinite" />
                      </line>
                      <line x1="20" y1="14" x2="23" y2="14" stroke="url(#cpuGradient)">
                        <animate attributeName="x1" values="20;21;20" dur="0.8s" begin="2s" repeatCount="indefinite" />
                      </line>
                      <line x1="1" y1="9" x2="4" y2="9" stroke="url(#cpuGradient)">
                        <animate attributeName="x2" values="4;3;4" dur="0.8s" begin="2.4s" repeatCount="indefinite" />
                      </line>
                      <line x1="1" y1="14" x2="4" y2="14" stroke="url(#cpuGradient)">
                        <animate attributeName="x2" values="4;3;4" dur="0.8s" begin="2.8s" repeatCount="indefinite" />
                      </line>
                    </svg>
                  )}
                  {cap.title === 'Voice AI Agents' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="botGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.1s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.1s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="botGlow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M12 2a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" stroke="url(#botGradient)" filter="url(#botGlow)">
                        <animate attributeName="d" values="M12 2a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z;M12 2a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" dur="0.1s" repeatCount="indefinite" />
                      </path>
                      <path d="M20 9v1a8 8 0 0 1-8 8h0a8 8 0 0 1-8-8V9" stroke="url(#botGradient)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="8" cy="8" r="1" fill="url(#botGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="16" cy="8" r="1" fill="url(#botGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="2s" begin="0.5s" repeatCount="indefinite" />
                      </circle>
                      <path d="M9 13h6" stroke="url(#botGradient)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="17" r="0.5" fill="url(#botGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="1.3s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{cap.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{cap.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
