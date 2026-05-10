import React from 'react';
import { motion } from 'framer-motion';

const EvolutionSection = () => {
  const milestones = [
    { year: "2021", title: "Market Genesis", desc: "Launched as a precision Lead Generation firm, mastering market signals." },
    { year: "2024", title: "AI Integration", desc: "Entered global collaborations to bridge human intent with intelligent automation." },
    { year: "2025", title: "System Synthesis", desc: "Developed and deployed proprietary AI architectures for global enterprise." }
  ];

  return (
    <section className="py-24 bg-[#050505] text-white relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/5 blur-[120px] rounded-full" />
      
      <div className="container mx-auto px-8 lg:px-20 relative z-10">
        <h2 className="text-4xl lg:text-6xl font-black mb-16 tracking-tighter">
          OUR <span className="text-orange-500">EVOLUTION.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {milestones.map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="relative p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md group transition-all"
            >
              {/* Year Badge */}
              <div className="text-5xl font-black text-white/10 group-hover:text-orange-500/20 transition-colors absolute top-4 right-6">
                {item.year}
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-1 bg-orange-500 mb-6 group-hover:w-20 transition-all duration-500" />
                <h3 className="text-2xl font-bold mb-4 italic">{item.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
              
              {/* Subtle 3D Depth Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EvolutionSection;
