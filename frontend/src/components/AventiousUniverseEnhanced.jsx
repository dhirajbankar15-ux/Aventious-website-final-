import React, { useEffect, useState } from 'react';

const AventiousUniverseEnhanced = () => {
  const [activeTab, setActiveTab] = useState('0');

  useEffect(() => {
    // 3D ENGINE: MOUSE-DRIVEN PARALLAX
    const stage = document.getElementById('depth-stage');
    const layers = document.querySelectorAll('.parallax-layer');

    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.pageX) / 25;
      const y = (window.innerHeight / 2 - e.pageY) / 25;

      layers.forEach(layer => {
        const speed = parseFloat(layer.getAttribute('data-speed'));
        const xMove = x * speed;
        const yMove = y * speed;
        layer.style.transform = `translate3d(${xMove}px, ${yMove}px, 0) rotateY(${x/2}deg) rotateX(${-y/2}deg)`;
      });
    };

    // TAB GLIDER SYSTEM
    const moveGlider = (index) => {
      const triggers = document.querySelectorAll('.t-trigger');
      const glider = document.querySelector('.glider-box');
      
      triggers.forEach((trigger, i) => {
        trigger.classList.remove('active');
      });
      triggers[index].classList.add('active');
      
      if (glider && triggers[index]) {
        const triggerRect = triggers[index].getBoundingClientRect();
        const containerRect = trigger.parentElement.getBoundingClientRect();
        glider.style.left = `${triggerRect.left - containerRect.left}px`;
        glider.style.width = `${triggerRect.width}px`;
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

      document.querySelectorAll('.parallax-layer').forEach(el => {
        el.classList.add('reveal-3d');
        observer.observe(el);
      });
    }, []);

    return (
    <>
      <div className="aventious-universe" id="depth-stage">
        {/* SPACE BACKGROUND WITH STRATA */}
        <div className="space-strata"></div>
        <div className="space-strata-mid"></div>

        {/* GLASS HUD NAVIGATION */}
        <nav className="glass-hud">
          <div className="logo-text">AVENTIOUS</div>
          <div className="nav-cluster">
            <span>GENESIS</span>
            <span>SYSTEMS</span>
            <button className="cta-mini">CONTACT</button>
          </div>
        </nav>

        {/* MAIN 3D STAGE */}
        <main className="interaction-zone">
          {/* FRONT PARALLAX LAYER */}
          <div className="parallax-layer layer-front" data-speed="0.2">
            <div className="status-indicator">
              <span className="pulse-dot"></span>
              <span>SYSTEM ACTIVE // EST. 2021</span>
            </div>
            
            <h1 className="kinetic-h1">
              THE ARCHITECTURE OF<br />
              <span className="gold-gradient">HUMAN CAPABILITY.</span>
            </h1>
            <p className="hero-subline">
              We engineer autonomous systems that command the next era of IT and Revenue Operations.
            </p>
            
            {/* TAB CONSOLE */}
            <div className="tab-console">
              <div className="glider-box"></div>
              <button className="t-trigger active" onClick={() => moveGlider(0)}>DEPLOY TALENT</button>
              <button className="t-trigger" onClick={() => moveGlider(1)}>OUR STORY</button>
            </div>
          </div>

          {/* MID PARALLAX LAYER */}
          <div className="parallax-layer layer-mid" data-speed="0.5">
            <div className="artifact-containment">
              <img src="no background image.png" alt="Aventious Logo" className="hero-3d-artifact" />
              <div className="reflection-plate"></div>
            </div>
            
            {/* METRICS OVERLAY */}
            <div className="metrics-overlay">
              <div className="metric"><span>ROI</span> <span>380%</span></div>
              <div className="metric"><span>LATENCY</span> <span>3ms</span></div>
            </div>
          </div>
        </main>

        {/* NOISE OVERLAY */}
        <div className="noise-overlay"></div>
      </div>

      <style jsx>{`
        :root {
          --gold: #ffb800;
          --orange: #ff6b00;
          --bg: #020202;
        }

        body { 
          background: var(--bg); 
          color: #fff; 
          font-family: 'Inter', sans-serif; 
          overflow: hidden; 
          margin: 0; 
        }

        /* 3D UNIVERSE STYLING */
        .aventious-universe {
          height: 100vh; 
          width: 100vw; 
          perspective: 2000px;
          overflow: hidden;
          position: relative;
        }

        /* SPACE BACKGROUND WITH STRATA */
        .space-strata {
          position: absolute; 
          inset: -10%;
          background-image: 
            linear-gradient(to right, rgba(255,107,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,107,0,0.05) 1px, transparent 1px);
          background-size: 60px 60px;
          transform: rotateX(60deg) translateZ(-300px);
        }

        .space-strata-mid {
          position: absolute; 
          inset: -10%;
          background-image: 
            linear-gradient(to right, rgba(255,107,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,107,0,0.05) 1px, transparent 1px);
          background-size: 80px 80px;
          transform: rotateX(60deg) translateZ(-200px);
        }

        /* GLASS HUD NAVIGATION */
        .glass-hud {
          position: fixed; 
          top: 0; 
          width: 100%; 
          z-index: 100; 
          padding: 40px 60px; 
          display: flex; 
          justify-content: space-between; 
          backdrop-filter: blur(10px); 
          background: rgba(0,0,0,0.2); 
        }

        .logo-text {
          font-size: 24px; 
          font-weight: 900; 
          letter-spacing: -0.05em; 
        }

        .nav-cluster {
          display: flex; 
          gap: 20px; 
        }

        .cta-mini {
          padding: 8px 16px; 
          font-size: 10px; 
          font-weight: 800; 
          letter-spacing: 2px; 
          color: #666; 
          border: 1px solid var(--gold); 
          background: transparent; 
          cursor: pointer; 
        }

        /* HERO KINETICS */
        .interaction-zone {
          height: 100%; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          transform-style: preserve-3d;
        }

        .parallax-layer {
          position: absolute; 
          pointer-events: none; 
        }

        .parallax-layer > * {
          pointer-events: auto; 
        }

        .layer-front {
          z-index: 1;
        }

        .layer-mid {
          z-index: 2;
        }

        .kinetic-h1 {
          font-size: clamp(3rem, 7vw, 6.5rem); 
          font-weight: 900; 
          line-height: 0.85; 
          letter-spacing: -0.04em; 
        }

        .gold-gradient {
          background: linear-gradient(135deg, var(--gold), var(--orange)); 
          -webkit-background-clip: text; 
          -webkit-text-fill-color: transparent; 
          background-clip: text; 
          filter: drop-shadow(0 0 30px rgba(255,107,0,0.3)); 
        }

        .hero-subline {
          color: #ccc; 
          max-width: 450px; 
          font-size: 18px; 
          font-weight: 300; 
          margin-bottom: 40px;
        }

        /* TAB CONSOLE */
        .tab-console {
          display: flex; 
          background: rgba(0,0,0,0.03); 
          border: 1px solid rgba(0,0,0,0.1); 
          padding: 5px; 
          position: relative; 
          margin-top: 50px; 
          width: fit-content;
        }

        .t-trigger {
          padding: 15px 35px; 
          font-size: 11px; 
          font-weight: 900; 
          letter-spacing: 2px; 
          z-index: 2; 
          position: relative; 
          transition: 0.3s; 
          color: #666; 
        }

        .t-trigger.active { 
          color: #fff; 
        }

        .glider-box {
          position: absolute; 
          height: calc(100% - 10px); 
          width: 165px; 
          background: var(--orange); 
          left: 5px; 
          top: 5px; 
          transition: 0.5s cubic-bezier(0.23, 1, 0.32, 1); 
          z-index: 1; 
          box-shadow: 0 0 25px rgba(249,115,22,0.4); 
        }

        /* 3D ARTIFACT */
        .artifact-containment {
          position: relative; 
          transform: translateZ(100px); 
        }

        .hero-3d-artifact {
          width: 100%; 
          max-width: 580px; 
          filter: drop-shadow(0 20px 80px rgba(249,115,22,0.5)); 
          animation: floating 6s ease-in-out infinite;
        }

        @keyframes floating {
          0%, 100% { transform: translateZ(100px) translateY(0) rotate(-2deg); }
          50% { transform: translateZ(250px) translateY(-30px) rotate(2deg); }
        }

        .reflection-plate {
          position: absolute; 
          bottom: -30px; 
          left: 50%; 
          transform: translateX(-50%) rotateX(90deg); 
          width: 200px; 
          height: 40px; 
          background: rgba(255,107,0,0.1); 
          border-radius: 50%; 
          filter: blur(20px); 
        }

        /* METRICS OVERLAY */
        .metrics-overlay {
          position: absolute; 
          bottom: -20px; 
          right: 0; 
          background: rgba(0,0,0,0.2); 
          padding: 15px; 
          border-left: 3px solid var(--gold); 
          font-family: monospace; 
          font-size: 10px; 
          color: #555; 
          backdrop-filter: blur(10px); 
        }

        .metric {
          margin-bottom: 5px; 
        }

        .pulse-dot {
          display: inline-block; 
          width: 8px; 
          height: 8px; 
          background: var(--gold); 
          border-radius: 50%; 
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        /* NOISE OVERLAY */
        .noise-overlay {
          position: fixed; 
          inset: 0; 
          background-image: url('https://grainy-gradients.vercel.app/noise.svg'); 
          opacity: 0.15; 
          pointer-events: none; 
          z-index: 999; 
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .tab-console {
            margin-top: 30px; 
          }

          .glider-box {
            width: 120px; 
          }

          .kinetic-h1 {
            font-size: clamp(1.5rem, 6vw, 3rem); 
          }

          .hero-subline {
            max-width: 100%; 
            font-size: 16px; 
          }

          .artifact-containment {
            padding: 0 20px; 
          }
        }
      `}</style>
    </>
  );
};

export default AventiousUniverseEnhanced;
