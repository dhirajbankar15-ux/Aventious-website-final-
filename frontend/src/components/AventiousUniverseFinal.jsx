import React, { useEffect, useState } from 'react';

const AventiousUniverseFinal = () => {
  const [activeTab, setActiveTab] = useState('0');

  useEffect(() => {
    // 3D ENGINE: MOUSE DEPTH TRACKING
    const stage = document.getElementById('parallax-stage');
    const layers = document.querySelectorAll('.p-layer');

    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.pageX) / 30;
      const y = (window.innerHeight / 2 - e.pageY) / 30;

      layers.forEach(layer => {
        const speed = parseFloat(layer.getAttribute('data-speed'));
        const xShift = x * speed;
        const yShift = y * speed;
        layer.style.transform = `translate3d(${xShift}px, ${yShift}px, 0) rotateY(${x/2}deg) rotateX(${-y/2}deg)`;
      });
    };

    // TAB GLIDER SYSTEM
    const updateGlider = (idx) => {
      const triggers = document.querySelectorAll('.c-btn');
      const glider = document.querySelector('.glider-box');
      
      triggers.forEach((trigger, i) => {
        trigger.classList.remove('active');
      });
      triggers[idx].classList.add('active');
      
      if (glider && triggers[idx]) {
        const triggerRect = triggers[idx].getBoundingClientRect();
        const containerRect = trigger.parentElement.getBoundingClientRect();
        glider.style.left = `${triggerRect.left - containerRect.left}px`;
        glider.style.width = `${triggerRect.width}px`;
      }
      
      setActiveTab(idx.toString());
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

      document.querySelectorAll('.p-layer').forEach(el => {
        el.classList.add('reveal-3d');
        observer.observe(el);
      });
    }, []);

  return (
    <>
      <div className="aventious-3d-universe" id="parallax-stage">
        {/* TECH GRID BACKGROUND */}
        <div className="space-grid-layer"></div>
        <div className="space-grid-mid"></div>
        
        {/* HUD HEADER */}
        <nav className="hud-header">
          <div className="logo">AVENTIOUS</div>
          <div className="nav-links">
            <span>SOLUTIONS</span>
            <span>GENESIS</span>
            <button className="contact-pill">START TRANSFORMATION</button>
          </div>
        </nav>

        {/* MAIN 3D STAGE */}
        <main className="interaction-core">
          {/* FRONT PARALLAX LAYER */}
          <div className="p-layer layer-front" data-speed="0.15">
            <div className="status-tag">
              <span className="live-dot"></span>
              <span>PROTOCOL ACTIVE // EST. 2021</span>
            </div>
            
            <h1 className="kinetic-h1">
              THE ARCHITECTURE OF<br />
              <span className="glow-text">HUMAN CAPABILITY.</span>
            </h1>
            <p className="mission-statement">Engineering autonomous systems that command next era of IT and Revenue Operations.</p>
            
            {/* TAB CONSOLE */}
            <div className="console-box">
              <div className="glider"></div>
              <button className="c-btn active" onClick={() => updateGlider(0)}>DEPLOY TALENT</button>
              <button className="c-btn" onClick={() => updateGlider(1)}>OUR GENESIS</button>
            </div>
          </div>

          {/* MID PARALLAX LAYER */}
          <div className="p-layer layer-mid" data-speed="0.4">
            <div className="artifact-glow-field"></div>
            <img src="no background image.png" alt="Aventious Logo" className="main-3d-asset" />
            <div className="hud-stats">
              <div className="stat-item"><span>ROI</span> <span>380%</span></div>
              <div className="stat-item"><span>LATENCY</span> <span>3ms</span></div>
            </div>
          </div>
        </main>

        {/* CINEMATIC GRAIN */}
        <div className="cinematic-grain"></div>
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
        .aventious-3d-universe {
          height: 100vh; 
          width: 100vw; 
          perspective: 2500px; /* Maximum Room Depth */
          overflow: hidden; 
          position: relative;
        }

        /* 3D TECH GRID */
        .space-grid-layer {
          position: absolute; 
          inset: -20%;
          background-image: 
            linear-gradient(to right, rgba(255,107,0,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,107,0,0.06) 1px, transparent 1px);
          background-size: 80px 80px; 
          transform: rotateX(65deg) translateZ(-400px); 
          animation: gridFlow 40s linear infinite;
        }

        .space-grid-mid {
          position: absolute; 
          inset: -10%;
          background-image: 
            linear-gradient(to right, rgba(255,107,0,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,107,0,0.06) 1px, transparent 1px);
          background-size: 80px 80px; 
          transform: rotateX(65deg) translateZ(-200px); 
          animation: gridFlow 40s linear infinite;
        }

        @keyframes gridFlow {
          from { background-position: 0 0; }
          to { background-position: 0 80px; }
        }

        /* HUD NAVIGATION */
        .hud-header {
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

        .nav-links {
          display: flex; 
          gap: 20px; 
        }

        .contact-pill {
          padding: 8px 16px; 
          font-size: 10px; 
          font-weight: 800; 
          letter-spacing: 2px; 
          color: #777; 
          border: 1px solid var(--gold); 
          background: transparent; 
          cursor: pointer; 
        }

        /* MAIN 3D STAGE */
        .interaction-core {
          height: 100%; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          transform-style: preserve-3d;
        }

        .p-layer {
          position: absolute; 
          pointer-events: none; 
          transition: transform 0.15s ease-out; 
        }

        .p-layer > * {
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

        .glow-text {
          background: linear-gradient(135deg, var(--gold), var(--orange)); 
          -webkit-background-clip: text; 
          -webkit-text-fill-color: transparent; 
          background-clip: text; 
          filter: drop-shadow(0 0 40px rgba(255,107,0,0.3)); 
        }

        .mission-statement {
          color: #ccc; 
          max-width: 450px; 
          font-size: 18px; 
          font-weight: 300; 
          margin-bottom: 40px; 
        }

        /* TAB CONSOLE */
        .console-box {
          display: flex; 
          background: rgba(0,0,0,0.04); 
          border: 1px solid rgba(0,0,0,0.1); 
          padding: 6px; 
          position: relative; 
          margin-top: 60px; 
          width: fit-content; 
          backdrop-filter: blur(15px); 
        }

        .c-btn {
          padding: 18px 40px; 
          font-size: 11px; 
          font-weight: 900; 
          letter-spacing: 3px; 
          z-index: 2; 
          position: relative; 
          transition: 0.4s; 
          color: #777; 
        }

        .c-btn.active { 
          color: #fff; 
        }

        .glider {
          position: absolute; 
          height: calc(100% - 12px); 
          width: 180px; 
          background: var(--orange); 
          left: 6px; 
          top: 6px; 
          transition: 0.7s cubic-bezier(0.23, 1, 0.32, 1); 
          z-index: 1; 
          box-shadow: 0 0 35px rgba(249,115,22,0.4); 
        }

        /* 3D ARTIFACT */
        .artifact-glow-field {
          position: absolute; 
          width: 600px; 
          height: 600px; 
          background: radial-gradient(circle, rgba(255,107,0,0.1) 0%, transparent 70%); 
          border-radius: 50%; 
          filter: blur(100px); 
          top: 50%; 
          left: 50%; 
          transform: translateX(-50%) rotateX(90deg); 
        }

        .main-3d-asset {
          width: 100%; 
          max-width: 580px; 
          filter: drop-shadow(0 30px 100px rgba(249,115,22,0.5)); 
          animation: artifactBreath 8s ease-in-out infinite;
        }

        @keyframes artifactBreath {
          0%, 100% { transform: translateZ(150px) translateY(0) rotate(-3deg); }
          50% { transform: translateZ(300px) translateY(-40px) rotate(3deg); }
        }

        /* HUD STATS */
        .hud-stats {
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

        .stat-item {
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
          .kinetic-h1 {
            font-size: clamp(1.5rem, 6vw, 3rem); 
          }

          .mission-statement {
            max-width: 100%; 
            font-size: 16px; 
          }

          .console-box {
            margin-top: 30px; 
          }

          .glider {
            width: 120px; 
          }
        }
      `}</style>
    </>
  );
};

export default AventiousUniverseFinal;
