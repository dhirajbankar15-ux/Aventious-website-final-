import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ServicesEnhanced = () => {
  const [activeTab, setActiveTab] = useState('0');

  useEffect(() => {
    // 3D SERVICE ENGINE
    const handleMouseMove = (e) => {
      const tabs = document.querySelectorAll('.svc-tab');
      const x = (window.innerWidth / 2 - e.pageX) / 40;
      const y = (window.innerHeight / 2 - e.pageY) / 40;

      tabs.forEach(tab => {
        const depth = parseFloat(tab.getAttribute('data-depth'));
        const xMove = x * depth;
        const yMove = y * depth;
        if(tab.classList.contains('active')){
            tab.style.transform = `translateZ(30px) rotateY(${xMove}deg) rotateX(${-yMove}deg)`;
        } else {
             tab.style.transform = `translateZ(0) rotateY(${xMove}deg) rotateX(${-yMove}deg)`;
        }
      });
    };

    // 3D TAB SYSTEM
    const handleSvcStage = (index) => {
      const tabs = document.querySelectorAll('.svc-tab');
      const panels = document.querySelectorAll('.prism-panel');
      const prism = document.getElementById('servicePrism');

      // Update Tabs
      tabs.forEach(tab => tab.classList.remove('active'));
      tabs[index].classList.add('active');

      // Activate Panels
      panels.forEach(panel => panel.classList.remove('active'));
      panels[index].classList.add('active');

      // 3D ROTATION: Calculate rotation based on index
      let rotation = 0;
      if (index === 0) rotation = 0;
      if (index === 1) rotation = -20; // Rotates away slightly
      if (index === 2) rotation = 20;

      prism.style.transform = `rotateX(${rotation}deg) translateZ(${rotation * 2}px)`;
      
      // PANEL UNFOLD: Ensures content exists
      const currentContent = panels[index].querySelector('.panel-content-depth');
      if (currentContent) {
        currentContent.style.transition = 'none';
        currentContent.style.transform = `translateZ(-100px)`;
        
        requestAnimationFrame(() => {
          currentContent.style.transition = 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1) 0.1s';
          currentContent.style.transform = 'translateZ(30px)';
        });
      }
      
      setActiveTab(index.toString());
    };

    // 3D SCROLL REVEAL ENGINE
    useEffect(() => {
      const observerOptions = { threshold: 0.1 };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, observerOptions);

      document.querySelectorAll('.prism-panel').forEach(el => {
        el.classList.add('reveal-3d');
        observer.observe(el);
      });
    }, []);

  return (
    <>
      {/* 3D BACKGROUND EFFECTS */}
      <div className="3d-depth-grid"></div>
      <div className="nebula-halo"></div>

      <div className="container mx-auto px-10 z-10 relative">
        {/* REVEALING HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="revealing-header text-center space-y-4 mb-20"
        >
          <span className="text-orange-500 font-bold tracking-[0.4em] uppercase text-xs">
            Aventious Multiservices // Core Capabilities
          </span>
          <h2 className="text-6xl md:text-7xl font-black text-white leading-none tracking-tightest mix-blend-difference">
            AUTONOMOUS<br />
            <span className="text-gradient-shimmer bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-yellow-400">
              ENGINEERING.
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto font-light italic">
            Comprehensive AI, SaaS, and Revenue Operations architectures engineered for exponential transformation.
          </p>
        </motion.div>

        {/* SERVICE NAVIGATOR WITH 3D TABS */}
        <div className="service-navigator flex flex-col md:flex-row justify-center items-center gap-6 mb-16 perspective-1000">
          <button 
            className={`svc-tab active group`}
            onClick={() => handleSvcStage(0)}
            data-depth="0.1"
          >
            <span className="active-line"></span> // Agentic AI
          </button>
          <button 
            className={`svc-tab group`}
            onClick={() => handleSvcStage(1)}
            data-depth="0.1"
          >
            <span className="active-line"></span> // Lead Lifecycle
          </button>
          <button 
            className={`svc-tab group`}
            onClick={() => handleSvcStage(2)}
            data-depth="0.1"
          >
            <span className="active-line"></span> // SaaS Ecosystems
          </button>
        </div>

        {/* 3D PRISM SERVICE DISPLAY */}
        <div className="services-prism-wrapper">
          <div className="prism-inner" id="servicePrism">
            
            {/* AGENTIC AI PANEL */}
            <div className={`prism-panel panel-agentic ${activeTab === '0' ? 'active' : ''}`}>
              <div className="panel-content-depth grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-block space-y-6"
                >
                  <h3 className="text-3xl font-black text-outline">
                    Custom Agentic Architectures
                  </h3>
                  <p className="text-gray-400 font-light leading-relaxed">
                    We design and deploy multi-agent systems built on advanced Gen-5 neural frameworks. Our agents don't just 'converse'; they navigate entire business workflows—replicate complex decision-making, manage continuous learning, and hand off tasks autonomously.
                  </p>
                  <div className="price-box font-mono text-orange-500 text-xs tracking-widest bg-white/5 p-4 border-l border-orange-500">
                    STATUS: DEPLOYABLE // ROI: 380% Avg // QUOTE REQUIRED
                  </div>
                  <button className="svc-cta group">
                    Request Demo 
                    <span className="group-hover:translate-x-2 transition-transform inline-block">→</span>
                  </button>
                </motion.div>
              </div>
            </div>

            {/* REVENUE PIPELINE PANEL */}
            <div className={`prism-panel panel-lifecycle ${activeTab === '1' ? 'active' : ''}`}>
              <div className="panel-content-depth grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-block space-y-6"
                >
                  <h3 className="text-3xl font-black text-outline">
                    Revenue Pipeline Architecture
                  </h3>
                  <p className="text-gray-400 font-light leading-relaxed">
                    Synthesizing our 2021 foundation in market signals with Gen-5 AI. This engine autonomously captures high-intent prospects, applies NeuralScan™ behavioral intelligence, ranks them (HeatRank™), and deploys Velocity Nurture™ within 91 seconds. Zero wasted pipeline.
                  </p>
                  <div className="price-box font-mono text-orange-500 text-xs tracking-widest bg-white/5 p-4 border-l border-orange-500">
                    VELOCITY: 91s MEDIAN // CPI: -63% Avg // starting $5K/mo
                  </div>
                  <button className="svc-cta group">
                    Audit My Pipeline 
                    <span className="group-hover:translate-x-2 transition-transform inline-block">→</span>
                  </button>
                </motion.div>
              </div>
            </div>

            {/* SAAS ECOSYSTEM PANEL */}
            <div className={`prism-panel panel-saas ${activeTab === '2' ? 'active' : ''}`}>
              <div className="panel-content-depth grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-block space-y-6"
                >
                  <h3 className="text-3xl font-black text-outline">
                    Cloud-Native Platforms
                  </h3>
                  <p className="text-gray-400 font-light leading-relaxed">
                    We architect cloud-native, multi-region SaaS platforms engineered for auto-scaling and infinite ambition. Our ecosystems feature deep API connectors (200+ integrations), real-time analytic dashboards, and enterprise-grade security protocols (SOC 2).
                  </p>
                  <div className="price-box font-mono text-orange-500 text-xs tracking-widest bg-white/5 p-4 border-l border-orange-500">
                    UPTIME: 99.99% // INTEGRATIONS: 200+ // support incl.
                  </div>
                  <button className="svc-cta group">
                    Deploy Platform 
                    <span className="group-hover:translate-x-2 transition-transform inline-block">→</span>
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CINEMATIC GRAIN OVERLAY */}
      <div className="cinematic-grain"></div>

      <style jsx>{`
        /* 3D ERA UTILITIES */
        :root {
          --orange-p: #f97316;
          --yellow-p: #fbbf24;
          --panel-w: 1200px;
        }

        /* 3D BACKGROUND */
        .3d-depth-grid {
          position: absolute;
          inset: -20%;
          background-image: 
            linear-gradient(to right, rgba(249, 115, 22, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(249, 115, 22, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
          transform: rotateX(70deg) translateZ(-400px);
          opacity: 0.5;
        }

        .nebula-halo {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(100px);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        /* SERVICE NAVIGATOR */
        .service-navigator {
          perspective: 1000px;
        }

        .svc-tab {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 15px 30px;
          font-family: monospace;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #666;
          position: relative;
          transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
          z-index: 2;
          transform: translateZ(0);
        }

        .svc-tab.active {
          color: #fff;
          background: transparent;
          border-color: rgba(255, 255, 255, 0.15);
          box-shadow: 0 0 40px rgba(249, 115, 22, 0.15);
          transform: translateZ(30px);
        }

        .active-line {
          position: absolute;
          left: 0;
          top: 0;
          width: 3px;
          height: 100%;
          background: var(--orange-p);
          transform: scaleY(0);
          transition: transform 0.4s ease;
        }

        .svc-tab.active .active-line {
          transform: scaleY(1);
        }

        /* 3D PRISM ENGINE */
        .services-prism-wrapper {
          perspective: var(--panel-w);
        }

        .prism-inner {
          position: relative;
          width: 100%;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.68, -0.6, 0.32, 1.6);
        }

        .prism-panel {
          display: none;
          width: 100%;
          transform-style: preserve-3d;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 80px 5%;
          border-radius: 20px;
          backdrop-filter: blur(20px);
        }

        .prism-panel.active {
          display: block;
        }

        .panel-content-depth {
          transform: translateZ(0);
        }

        .panel-content-depth > * {
          transform: translateZ(30px);
        }

        .text-outline {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
          color: transparent;
        }

        .text-gradient-shimmer {
          background-size: 200% auto;
          animation: shimmerFlow 5s linear infinite;
        }

        @keyframes shimmerFlow {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }

        .price-box {
          background: rgba(255, 255, 255, 0.05);
          padding: 4px;
          border-left: 3px solid var(--orange-p);
          font-family: monospace;
          font-size: 10px;
          color: var(--orange-p);
          text-transform: uppercase;
        }

        .svc-cta {
          padding: 18px 40px;
          background: transparent;
          border: 1px solid white;
          color: white;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 11px;
        }

        .group-hover\\:translate-x-2 {
          transition: transform 0.3s;
        }

        .group:hover .group-hover\\:translate-x-2 {
          transform: translateX(4px);
        }

        /* CINEMATIC GRAIN */
        .cinematic-grain {
          position: fixed;
          inset: 0;
          background-image: url('https://grainy-gradients.vercel.app/noise.svg');
          opacity: 0.18;
          pointer-events: none;
          z-index: 999;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .prism-panel {
            padding: 40px 3%;
          }

          .svc-tab {
            padding: 12px 20px;
            font-size: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default ServicesEnhanced;
