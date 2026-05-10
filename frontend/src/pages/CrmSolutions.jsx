import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, PieChart, Mail, GitBranch, Target, Star } from "lucide-react";

const features = [
  { icon: Users, title: "360° Customer View", desc: "Every interaction, deal, and touchpoint unified in a single profile." },
  { icon: PieChart, title: "AI Sales Forecasting", desc: "Predict quarterly revenue within 5% accuracy using your pipeline data." },
  { icon: Mail, title: "Email Automation", desc: "Hyper-personalized sequences that convert 3x better than templates." },
  { icon: GitBranch, title: "Pipeline Management", desc: "Visual kanban with drag-and-drop stages, custom fields, and automation triggers." },
  { icon: Target, title: "Lead Scoring", desc: "Machine-learning lead scores that tell your team exactly where to focus." },
  { icon: Star, title: "Team Collaboration", desc: "Shared notes, mentions, tasks, and deals visible to the right people instantly." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};
const itemVariants = {
  hidden: { opacity: 0, scale: 0.88, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const pipelineStages = ["Prospect", "Qualified", "Proposal", "Negotiation", "Closed"];
const deals = [
  { name: "Nexus Corp", value: "$280K", stage: 3 },
  { name: "Orion Labs", value: "$95K", stage: 1 },
  { name: "Vertex AI", value: "$420K", stage: 4 },
  { name: "BluePeak", value: "$65K", stage: 2 },
];

export default function CrmSolutions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="crm" className="relative py-28 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_left,rgba(255,107,0,0.07)_0,transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row-reverse gap-20 items-start">
          {/* Right text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2"
          >
            <motion.span variants={itemVariants} className="text-primary text-sm font-semibold uppercase tracking-widest">
              CRM Solutions
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
              Close More.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
                Lose Less.
              </span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-white/60 text-lg mb-10">
              Aventious CRM is built for revenue teams who refuse to leave money on the table. Real-time insights, intelligent automation, and pipeline clarity that turns your sales process into a predictable engine.
            </motion.p>
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {features.map((f) => (
                <motion.div
                  key={f.title}
                  variants={itemVariants}
                  className="flex gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white text-sm font-semibold mb-1">{f.title}</h3>
                    <p className="text-white/40 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Left pipeline mockup */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2 w-full"
          >
            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-white/30 text-xs font-mono">aventious-crm — pipeline</span>
              </div>

              {/* Pipeline stages */}
              <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                {pipelineStages.map((s, i) => (
                  <div
                    key={s}
                    className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      i === 2 ? "bg-primary/20 text-primary border border-primary/30" : "bg-white/10 text-white/50 border border-white/10"
                    }`}
                  >
                    {s}
                  </div>
                ))}
              </div>

              {/* Deal cards */}
              <div className="space-y-3">
                {deals.map((deal, i) => (
                  <motion.div
                    key={deal.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.15 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/10 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-amber-400 flex items-center justify-center text-black font-bold text-xs">
                        {deal.name[0]}
                      </div>
                      <div>
                        <div className="text-white text-sm font-medium">{deal.name}</div>
                        <div className="text-white/40 text-xs">{pipelineStages[deal.stage]}</div>
                      </div>
                    </div>
                    <div className="text-primary font-bold text-sm">{deal.value}</div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom metric */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 }}
                className="mt-6 pt-4 border-t border-white/10 flex justify-between text-sm"
              >
                <div>
                  <div className="text-white/40 text-xs mb-1">Total Pipeline</div>
                  <div className="text-white font-bold">$860K</div>
                </div>
                <div className="text-right">
                  <div className="text-white/40 text-xs mb-1">Forecast</div>
                  <div className="text-green-400 font-bold">+23% vs last Q</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
