import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Smartphone, Tablet, Monitor, Cpu, Layers, RefreshCw } from "lucide-react";

const steps = [
  { num: "01", label: "Discovery", desc: "Deep dive into your goals, users, and competitive landscape. We define success before writing a line of code." },
  { num: "02", label: "Design", desc: "Wireframes, prototypes, and user testing. Every interaction is considered, every flow mapped." },
  { num: "03", label: "Development", desc: "Agile sprints with weekly demos. Clean code, comprehensive testing, zero technical debt." },
  { num: "04", label: "Launch", desc: "App Store, Play Store, or web deployment — with CI/CD pipelines, monitoring, and zero-downtime releases." },
  { num: "05", label: "Scale", desc: "Post-launch performance tuning, feature roadmaps, and long-term partnership for ongoing growth." },
];

const platforms = [
  { icon: Smartphone, label: "iOS Native", tech: "Swift / SwiftUI" },
  { icon: Smartphone, label: "Android Native", tech: "Kotlin / Jetpack" },
  { icon: Layers, label: "React Native", tech: "Cross-platform" },
  { icon: Monitor, label: "Web Apps", tech: "React / Next.js" },
  { icon: Tablet, label: "Tablet / iPad", tech: "Responsive native" },
  { icon: Cpu, label: "PWA", tech: "Progressive Web Apps" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.93 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut", type: "spring", stiffness: 120, damping: 20 } },
};

export default function AppDevelopment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="app-dev" className="relative py-28 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,107,0,0.07)_0,transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
            App Development
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
            Apps That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
              People Love
            </span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/60 text-lg">
            Native iOS, Android, and cross-platform apps engineered to delight users and scale with your business. From idea to App Store — we own every phase.
          </motion.p>
        </motion.div>

        {/* Platform support */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20"
        >
          {platforms.map((p) => (
            <motion.div
              key={p.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl border border-white/10 bg-white/5 text-center hover:border-primary/30 hover:shadow-[0_0_20px_rgba(255,107,0,0.08)] transition-all duration-300 group"
            >
              <div className="w-7 h-7 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform">
                {(p.label === 'iOS Native' || p.label === 'Android Native') && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <defs>
                      <linearGradient id="phoneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316">
                          <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" stopColor="#fbbf24">
                          <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2s" repeatCount="indefinite" />
                        </stop>
                      </linearGradient>
                      <filter id="phoneGlow">
                        <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="url(#phoneGradient)" filter="url(#phoneGlow)">
                      <animate attributeName="stroke-width" values="2;3;2" dur="1.5s" repeatCount="indefinite" />
                      <animate attributeName="rx" values="2;3;2" dur="2.5s" repeatCount="indefinite" />
                    </rect>
                    <rect x="8" y="6" width="8" height="8" rx="1" stroke="url(#phoneGradient)" fill="url(#phoneGradient)" opacity="0.1">
                      <animate attributeName="opacity" values="0.1;0.3;0.1" dur="1.8s" repeatCount="indefinite" />
                      <animate attributeName="y" values="6;5;6" dur="3s" repeatCount="indefinite" />
                    </rect>
                    <line x1="12" y1="18" x2="12.01" y2="18" stroke="url(#phoneGradient)">
                      <animate attributeName="opacity" values="0.5;1;0.5" dur="1s" repeatCount="indefinite" />
                    </line>
                    <circle cx="12" cy="5" r="0.5" fill="url(#phoneGradient)">
                      <animate attributeName="r" values="0.5;1.2;0.5" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="9" cy="10" r="0.3" fill="url(#phoneGradient)">
                      <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="15" cy="10" r="0.3" fill="url(#phoneGradient)">
                      <animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
                    </circle>
                    {p.label === 'iOS Native' && (
                      <path d="M10 12 L14 12 M12 10 L12 14" stroke="url(#phoneGradient)" strokeWidth="1.5">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.2s" repeatCount="indefinite" />
                      </path>
                    )}
                    {p.label === 'Android Native' && (
                      <path d="M10 11 L11 12 L14 9" stroke="url(#phoneGradient)" strokeWidth="1.5" fill="none">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.2s" repeatCount="indefinite" />
                      </path>
                    )}
                  </svg>
                )}
                {p.label === 'React Native' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <defs>
                      <linearGradient id="layersGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316">
                          <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.3s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" stopColor="#fbbf24">
                          <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.3s" repeatCount="indefinite" />
                        </stop>
                      </linearGradient>
                    </defs>
                    <polygon points="12 2 2 7 12 12 22 7 12 2" stroke="url(#layersGradient)">
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 12 7"
                        to="360 12 7"
                        dur="8s"
                        repeatCount="indefinite"
                      />
                    </polygon>
                    <polygon points="2 17 12 22 22 17" stroke="url(#layersGradient)">
                      <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
                    </polygon>
                    <polygon points="2 12 12 17 22 12" stroke="url(#layersGradient)">
                      <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.7s" repeatCount="indefinite" />
                    </polygon>
                  </svg>
                )}
                {p.label === 'Web Apps' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <defs>
                      <linearGradient id="monitorGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316">
                          <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.1s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" stopColor="#fbbf24">
                          <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.1s" repeatCount="indefinite" />
                        </stop>
                      </linearGradient>
                    </defs>
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="url(#monitorGradient)">
                      <animate attributeName="stroke-dasharray" values="0 100;100 100" dur="3s" repeatCount="indefinite" />
                    </rect>
                    <line x1="8" y1="21" x2="16" y2="21" stroke="url(#monitorGradient)">
                      <animate attributeName="stroke-width" values="2;4;2" dur="1.8s" repeatCount="indefinite" />
                    </line>
                    <line x1="12" y1="17" x2="12" y2="21" stroke="url(#monitorGradient)">
                      <animate attributeName="opacity" values="0.5;1;0.5" dur="1.2s" repeatCount="indefinite" />
                    </line>
                    <circle cx="12" cy="10" r="1" fill="url(#monitorGradient)">
                      <animate attributeName="r" values="1;1.5;1" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                  </svg>
                )}
                {p.label === 'Tablet / iPad' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <defs>
                      <linearGradient id="tabletGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316">
                          <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.4s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" stopColor="#fbbf24">
                          <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.4s" repeatCount="indefinite" />
                        </stop>
                      </linearGradient>
                    </defs>
                    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" stroke="url(#tabletGradient)">
                      <animate attributeName="stroke-width" values="2;3;2" dur="2s" repeatCount="indefinite" />
                    </rect>
                    <line x1="12" y1="18" x2="12.01" y2="18" stroke="url(#tabletGradient)">
                      <animate attributeName="opacity" values="0.6;1;0.6" dur="1.3s" repeatCount="indefinite" />
                    </line>
                    <rect x="8" y="6" width="8" height="6" stroke="url(#tabletGradient)">
                      <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" />
                    </rect>
                  </svg>
                )}
                {p.label === 'PWA' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <defs>
                      <linearGradient id="cpuGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316">
                          <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.2s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" stopColor="#fbbf24">
                          <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.2s" repeatCount="indefinite" />
                        </stop>
                      </linearGradient>
                    </defs>
                    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" stroke="url(#cpuGradient)">
                      <animate attributeName="stroke-width" values="2;3;2" dur="1.7s" repeatCount="indefinite" />
                    </rect>
                    <rect x="9" y="9" width="6" height="6" stroke="url(#cpuGradient)">
                      <animate attributeName="opacity" values="0.5;1;0.5" dur="1.4s" repeatCount="indefinite" />
                    </rect>
                    <line x1="9" y1="1" x2="9" y2="4" stroke="url(#cpuGradient)">
                      <animate attributeName="y2" values="4;3;4" dur="0.9s" repeatCount="indefinite" />
                    </line>
                    <line x1="15" y1="1" x2="15" y2="4" stroke="url(#cpuGradient)">
                      <animate attributeName="y2" values="4;3;4" dur="0.9s" begin="0.3s" repeatCount="indefinite" />
                    </line>
                    <line x1="9" y1="20" x2="9" y2="23" stroke="url(#cpuGradient)">
                      <animate attributeName="y1" values="20;21;20" dur="0.9s" begin="0.6s" repeatCount="indefinite" />
                    </line>
                    <line x1="15" y1="20" x2="15" y2="23" stroke="url(#cpuGradient)">
                      <animate attributeName="y1" values="20;21;20" dur="0.9s" begin="0.9s" repeatCount="indefinite" />
                    </line>
                    <line x1="20" y1="9" x2="23" y2="9" stroke="url(#cpuGradient)">
                      <animate attributeName="x1" values="20;21;20" dur="0.9s" begin="1.2s" repeatCount="indefinite" />
                    </line>
                    <line x1="20" y1="14" x2="23" y2="14" stroke="url(#cpuGradient)">
                      <animate attributeName="x1" values="20;21;20" dur="0.9s" begin="1.5s" repeatCount="indefinite" />
                    </line>
                    <line x1="1" y1="9" x2="4" y2="9" stroke="url(#cpuGradient)">
                      <animate attributeName="x2" values="4;3;4" dur="0.9s" begin="1.8s" repeatCount="indefinite" />
                    </line>
                    <line x1="1" y1="14" x2="4" y2="14" stroke="url(#cpuGradient)">
                      <animate attributeName="x2" values="4;3;4" dur="0.9s" begin="2.1s" repeatCount="indefinite" />
                    </line>
                  </svg>
                )}
              </div>
              <div className="text-white text-xs font-semibold">{p.label}</div>
              <div className="text-white/40 text-xs mt-0.5">{p.tech}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Process steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Connecting line */}
          <div className="absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                variants={itemVariants}
                className="relative text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { 
                    scale: 1,
                    background: [
                      "linear-gradient(to bottom right, #f97316, #fbbf24)",
                      "linear-gradient(to bottom right, #fbbf24, #f97316)",
                      "linear-gradient(to bottom right, #f97316, #fbbf24)"
                    ]
                  } : {}}
                  transition={{ 
                    delay: 0.3 + i * 0.1, 
                    type: "spring", 
                    stiffness: 200,
                    background: {
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 8,
                      delay: i * 1.5
                    }
                  }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(255,107,0,0.4)] relative z-10"
                  style={{
                    boxShadow: isInView ? [
                      "0 0 20px rgba(255,107,0,0.4)",
                      "0 0 40px rgba(255,107,0,0.8)",
                      "0 0 20px rgba(255,107,0,0.4)"
                    ] : "0 0 20px rgba(255,107,0,0.4)",
                    transition: "all 0.5s ease-in-out"
                  }}
                >
                  <motion.span 
                    className="text-black font-extrabold text-sm"
                    animate={isInView ? {
                      scale: [1, 1.2, 1],
                      color: ["#000000", "#ffffff", "#000000"]
                    } : {}}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 8,
                      delay: i * 1.5
                    }}
                  >
                    {step.num}
                  </motion.span>
                </motion.div>
                <motion.h3 
                  className="text-white font-semibold mb-2"
                  animate={isInView ? {
                    color: ["#ffffff", "#f97316", "#ffffff"],
                    scale: [1, 1.05, 1]
                  } : {}}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 8,
                    delay: i * 1.5
                  }}
                >
                  {step.label}
                </motion.h3>
                <motion.p 
                  className="text-white/40 text-sm leading-relaxed"
                  animate={isInView ? {
                    color: ["rgba(255,255,255,0.4)", "rgba(255,255,255,0.8)", "rgba(255,255,255,0.4)"]
                  } : {}}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 8,
                    delay: i * 1.5
                  }}
                >
                  {step.desc}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
