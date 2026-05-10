import './marquee.css';

const ITEMS_A = [
  "SaaS Platforms", "AI Bot Agents", "CRM Systems", "HR Applications",
  "Marketing Automation", "Web Development", "App Development", "Lead Generation",
  "Cloud Infrastructure", "Enterprise Security", "Digital Transformation", "AI Analytics",
];

const ITEMS_B = [
  "Next-Gen Technology", "Scalable Solutions", "Real-Time Analytics", "Smart Automation",
  "Global Delivery", "Full-Stack Engineering", "Product Innovation", "Growth Engineering",
  "API Integrations", "Voice AI", "Predictive Models", "Revenue Ops",
];

function Track({ items, reverse = false }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden relative group">
      <div
        className={`flex gap-0 whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6 transition-all duration-300 group-hover:text-white/40">
            <span className="text-white/25 text-sm font-medium tracking-widest uppercase transition-colors duration-300">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-primary/40 shrink-0 transition-all duration-300 group-hover:bg-primary/60 group-hover:scale-125" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MarqueeBar() {
  return (
    <div className="relative py-6 overflow-hidden border-y border-white/[0.06] bg-gradient-to-b from-black/50 to-black/30">
      {/* Enhanced gradient edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none" />
      
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-50" />
      
      <div className="space-y-4 relative z-10">
        <Track items={ITEMS_A} />
        <Track items={ITEMS_B} reverse />
      </div>
    </div>
  );
}
