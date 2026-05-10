import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserPlus, ClipboardList, DollarSign, Calendar, Award, BarChart2 } from "lucide-react";

const features = [
  { icon: UserPlus, title: "Smart Onboarding", desc: "Automated onboarding journeys with e-signatures, training modules, and day-one checklists." },
  { icon: DollarSign, title: "Payroll Integration", desc: "Seamlessly sync with payroll providers. Error-free, compliant, and always on time." },
  { icon: Calendar, title: "Leave Management", desc: "One-click approvals, leave balance tracking, and holiday calendars across time zones." },
  { icon: Award, title: "Performance Reviews", desc: "360-degree feedback, OKR tracking, and automated review cycles that actually get done." },
  { icon: ClipboardList, title: "Talent Acquisition", desc: "ATS built-in — from job posting to offer letter with AI-assisted candidate scoring." },
  { icon: BarChart2, title: "Workforce Analytics", desc: "Headcount, attrition, engagement, and cost-per-hire dashboards in real time." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: 70, rotateY: 4 },
  visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const employees = [
  { name: "Sarah Chen", role: "Product Lead", dept: "Engineering", status: "Active", perf: 94 },
  { name: "Marcus Reid", role: "Sales Director", dept: "Revenue", status: "Active", perf: 88 },
  { name: "Priya Menon", role: "UX Designer", dept: "Design", status: "On Leave", perf: 91 },
  { name: "James Okafor", role: "Data Analyst", dept: "Analytics", status: "Active", perf: 79 },
];

export default function HrApplication() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="hr" className="relative py-28 overflow-hidden" style={{ background: "linear-gradient(180deg, #000 0%, #050204 50%, #000 100%)" }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,200,0,0.06)_0,transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          {/* Left */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2"
          >
            <motion.span variants={itemVariants} className="text-amber-400 text-sm font-semibold uppercase tracking-widest">
              HR Application
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight">
              People-First{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-primary">
                HR Tech
              </span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-white/60 text-lg mb-10">
              Aventious HR transforms your people operations from reactive to proactive. Unified employee lifecycle management — from hire to retire — without the complexity.
            </motion.p>
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {features.map((f) => (
                <motion.div
                  key={f.title}
                  variants={itemVariants}
                  className="flex gap-3 p-4 rounded-xl border border-white/10 bg-white/5 hover:border-amber-500/30 transition-all duration-300 group"
                >
                  <f.icon className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
                  <div>
                    <h3 className="text-white text-sm font-semibold mb-1">{f.title}</h3>
                    <p className="text-white/40 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — employee dashboard mockup */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:w-1/2 w-full"
          >
            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-white font-semibold text-sm">Team Overview</div>
                  <div className="text-white/40 text-xs mt-0.5">April 2026 — 142 employees</div>
                </div>
                <div className="flex gap-2">
                  <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs border border-green-500/20">136 Active</div>
                  <div className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs border border-amber-500/20">6 Leave</div>
                </div>
              </div>

              <div className="space-y-3">
                {employees.map((emp, i) => (
                  <motion.div
                    key={emp.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-black/40 border border-white/10 hover:border-amber-500/20 transition-colors"
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-black text-xs font-bold flex-shrink-0"
                      style={{ background: `hsl(${(i * 37 + 25) % 360}, 100%, 55%)` }}
                    >
                      {emp.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-sm font-medium">{emp.name}</div>
                      <div className="text-white/40 text-xs">{emp.role} · {emp.dept}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs mb-1 ${emp.status === "Active" ? "text-green-400" : "text-amber-400"}`}>
                        {emp.status}
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-16 h-1 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-amber-400"
                            style={{ width: `${emp.perf}%` }}
                          />
                        </div>
                        <span className="text-white/50 text-xs">{emp.perf}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 }}
                className="mt-5 grid grid-cols-3 gap-3 pt-4 border-t border-white/10"
              >
                {[
                  { label: "Avg Performance", value: "88%" },
                  { label: "Retention Rate", value: "96.2%" },
                  { label: "Open Roles", value: "8" },
                ].map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="text-primary font-bold text-lg">{m.value}</div>
                    <div className="text-white/30 text-xs">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
