import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layout, ShoppingBag, Smartphone, Gauge, Code2, Globe } from "lucide-react";
import '../components/marquee.css';

const offerings = [
  { icon: Layout, title: "Corporate Websites", desc: "Brand-defining corporate sites that establish authority and convert enterprise visitors." },
  { icon: ShoppingBag, title: "E-Commerce Platforms", desc: "High-performance Shopify, custom React storefronts, and headless commerce that sells." },
  { icon: Smartphone, title: "Landing Pages", desc: "Conversion-optimized campaign pages. A/B tested. Performance-first. Always above 90 on Lighthouse." },
  { icon: Code2, title: "Web Applications", desc: "Complex SaaS UIs, dashboards, portals, and data-heavy applications built in React and Next.js." },
  { icon: Gauge, title: "Performance Optimization", desc: "Core Web Vitals tuning, CDN configuration, caching strategies — from slow to sub-second." },
  { icon: Globe, title: "Multilingual & Accessible", desc: "WCAG 2.1 AA compliance and i18n-ready sites that serve every market and every user." },
];

const projects = [
  { name: "Nexus Finance", type: "Corporate + App", color: "from-blue-500 to-blue-700" },
  { name: "Orion Commerce", type: "E-Commerce", color: "from-emerald-500 to-emerald-700" },
  { name: "Vertex SaaS", type: "Web Application", color: "from-primary to-amber-500" },
  { name: "BluePeak Labs", type: "Landing Pages", color: "from-purple-500 to-purple-700" },
  { name: "Solaris Media", type: "Media Platform", color: "from-rose-500 to-rose-700" },
  { name: "Luminary HR", type: "HR Portal", color: "from-teal-500 to-teal-700" },
];

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const itemVariants = {
  hidden: { opacity: 0, x: -55, rotateY: -3 },
  visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

export default function WebsiteBuilding() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="web-dev" className="relative py-28 overflow-hidden" style={{ background: "linear-gradient(180deg, #000 0%, #030301 50%, #000 100%)" }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,107,0,0.07)_0,transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-3xl mb-20"
        >
          <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
            Website Building
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
            Websites That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
              Win Business
            </span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/60 text-lg">
            Every pixel earns its place. We build websites that are engineered for speed, optimized for conversion, and designed to represent your brand at its absolute best.
          </motion.p>
        </motion.div>

        {/* Portfolio grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16"
        >
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              variants={itemVariants}
              whileHover={{ scale: 1.03, rotateX: -2, rotateY: 2 }}
              style={{ transformStyle: "preserve-3d", perspective: 600 }}
              className="relative rounded-2xl overflow-hidden aspect-video group cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
              <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-primary/30 transition-colors" />
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <div className="text-white font-semibold text-sm">{p.name}</div>
                <div className="text-white/50 text-xs">{p.type}</div>
              </div>
              <div className="absolute top-3 right-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(255,107,0,0.8)]" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech stack */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {offerings.map((o) => (
            <motion.div
              key={o.title}
              variants={itemVariants}
              className="p-6 rounded-xl border border-white/10 bg-white/5 hover:border-primary/30 transition-all duration-300 group flex gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <o.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-2">{o.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{o.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
