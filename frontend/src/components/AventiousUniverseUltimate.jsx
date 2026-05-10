import React, { useEffect, useState } from 'react';

const AventiousUniverseUltimate = () => {
  const [activeTab, setActiveTab] = useState('0');

  useEffect(() => {
    // INITIAL DEPTH ENGINE
    const layers = document.querySelectorAll('.depth-layer');

    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.pageX) / 30;
      const y = (window.innerHeight / 2 - e.pageY) / 30;

      layers.forEach(layer => {
        const depth = parseFloat(layer.getAttribute('data-depth'));
        const xShift = x * depth;
        const yShift = y * depth;
        layer.style.transform = `translate3d(${xShift}px, ${yShift}px, 0) rotateY(${x/2}deg) rotateX(${-y/2}deg)`;
      });
    };

    // TAB LOGIC SYSTEM
    const updateStage = (idx) => {
      const btns = document.querySelectorAll('.tab-btn');
      const glider = document.querySelector('.active-glider');
      
      btns.forEach(btn => btn.classList.remove('active'));
      btns[idx].classList.add('active');
      
      if (glider && btns[idx]) {
        const btnRect = btns[idx].getBoundingClientRect();
        const containerRect = btns[idx].parentElement.getBoundingClientRect();
        glider.style.left = `${btnRect.left - containerRect.left}px`;
        glider.style.width = `${btnRect.width}px`;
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

      document.querySelectorAll('.depth-layer').forEach(el => {
        el.classList.add('reveal-3d');
        observer.observe(el);
      });
    }, []);

  return (
    <>
      <div className="aventious-3d-universe" id="depth-viewport">
        {/* GRID DEPTH LAYER */}
        <div className="grid-depth-layer"></div>
        <div className="nebula-radial-mask"></div>
        
        {/* HUD NAVIGATION */}
        <nav className="hud-navigation">
          <div className="brand-logo">AVENTIOUS</div>
          <div className="nav-links">
            <a href="#services">CAPABILITIES</a>
            <a href="#genesis">OUR GENESIS</a>
            <button className="contact-trigger">REQUEST AUDIT</button>
          </div>
        </nav>

        {/* MAIN INTERACTION THEATER */}
        <main className="interaction-theater">
          {/* FRONT DEPTH LAYER */}
          <div className="depth-layer layer-front" data-depth="0.12">
            <div className="status-indicator">
              <span className="active-pulse"></span>
              <span>OPERATIONAL // EST. 2021</span>
            </div>
            
            <h1 className="master-title">
              THE ARCHITECTURE OF<br />
              <span className="gold-shimmer">HUMAN CAPABILITY.</span>
            </h1>
            <p className="strategic-brief">
              Engineering autonomous systems that command the next era of <br />
              IT Infrastructure and Global Revenue Operations.
            </p>
            
            {/* TAB COMMAND CENTER */}
            <div className="tab-command-center">
              <div className="active-glider"></div>
              <button className="tab-btn active" onClick={() => updateStage(0)}>DEPLOY TALENT</button>
              <button className="tab-btn" onClick={() => updateStage(1)}>OUR GENESIS</button>
            </div>
          </div>

          {/* MID DEPTH LAYER */}
          <div className="depth-layer layer-mid" data-depth="0.45">
            <div className="artifact-containment-glow"></div>
            <img src="no background image.png" alt="Aventious 3D Asset" className="hero-3d-artifact" />
            
            {/* LIVE METRICS HUD */}
            <div className="live-metrics-hud">
              <div className="hud-stat"><span>PIPELINE MULTIPLIER</span> <span>4.7x</span></div>
              <div className="hud-stat"><span>API LATENCY</span> <span>3ms</span></div>
            </div>
          </div>
        </main>

        {/* CINEMATIC GRAIN OVERLAY */}
        <div className="cinematic-overlay-grain"></div>
      </div>

      <style jsx>{`
        :root {
          --gold-prime: #ffb800;
          --orange-prime: #ff6b00;
          --bg-deep: #020202;
          --white-alpha: rgba(255, 255, 255, 0.05);
        }

        body { 
          background: var(--bg-deep); 
          color: #fff; 
          font-family: 'Inter', sans-serif; 
          overflow: hidden; 
          margin: 0; 
        }

        /* 3D UNIVERSE STYLING */
        .aventious-3d-universe {
          height: 100vh; 
          width: 100vw; 
          perspective: 2500px; /* Maximize Z-Depth */
          overflow: hidden; 
        }

        /* GRID DEPTH LAYER */
        .grid-depth-layer {
          position: absolute; 
          inset: -20%;
          background-image: 
            linear-gradient(to right, rgba(255,107,0,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,107,0,0.06) 1px, transparent 1px);
          background-size: 80px 80px; 
          transform: rotateX(65deg) translateZ(-450px); 
          animation: gridVelocity 40s linear infinite;
        }

        @keyframes gridVelocity {
          from { background-position: 0 0; }
          to { background-position: 0 80px; }
        }

        /* KINETIC TYPOGRAPHY */
        .interaction-theater {
          height: 100%; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          transform-style: preserve-3d;
        }

        .depth-layer {
          position: absolute; 
          pointer-events: none; 
          transition: transform 0.2s cubic-bezier(0.1, 1, 0.2, 1); 
        }

        .depth-layer > * {
          pointer-events: auto; 
        }

        .layer-front {
          z-index: 1; 
        }

        .layer-mid {
          z-index: 2; 
        }

        .master-title {
          font-size: clamp(3rem, 7.5vw, 6.5rem); 
          font-weight: 900; 
          line-height: 0.85; 
          letter-spacing: -0.06em; 
        }

        .gold-shimmer {
          background: linear-gradient(135deg, var(--gold-prime), var(--orange-prime)); 
          -webkit-background-clip: text; 
          -webkit-text-fill-color: transparent; 
          background-clip: text; 
          filter: drop-shadow(0 0 40px rgba(255,107,0,0.35)); 
        }

        .strategic-brief {
          color: #ccc; 
          max-width: 450px; 
          font-size: 18px; 
          font-weight: 300; 
          margin-bottom: 40px; 
        }

        /* TAB COMMAND CENTER */
        .tab-command-center {
          display: flex; 
          background: var(--white-alpha); 
          border: 1px solid rgba(255, 255, 255, 0.1); 
          padding: 6px; 
          position: relative; 
          margin-top: 60px; 
          width: fit-content; 
          backdrop-filter: blur(20px); 
        }

        .tab-btn {
          padding: 18px 45px; 
          font-size: 10px; 
          font-weight: 900; 
          letter-spacing: 3px; 
          z-index: 2; 
          position: relative; 
          transition: 0.4s; 
          color: #777; 
          cursor: pointer; 
          background: transparent; 
          border: none; 
        }

        .tab-btn.active { 
          color: #fff; 
        }

        .active-glider {
          position: absolute; 
          height: calc(100% - 12px); 
          width: 190px; 
          background: var(--orange-prime); 
          left: 6px; 
          top: 6px; 
          transition: 0.7s cubic-bezier(0.19, 1, 0.22, 1); 
          z-index: 1; 
          box-shadow: 0 0 40px rgba(249,115,22,0.4); 
        }

        /* 3D ARTIFACT DYNAMICS */
        .artifact-containment-glow {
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

        .hero-3d-artifact {
          width: 100%; 
          max-width: 580px; 
          filter: drop-shadow(0 40px 100px rgba(249,115,22,0.45)); 
          animation: artifactPulse 8s ease-in-out infinite;
        }

        @keyframes artifactPulse {
          0%, 100% { transform: translateZ(150px) translateY(0) rotate(-3deg); }
          50% { transform: translateZ(320px) translateY(-40px) rotate(3deg); }
        }

        /* HUD METRICS */
        .live-metrics-hud {
          position: absolute; 
          bottom: -20px; 
          right: 0; 
          background: rgba(0,0,0,0.2); 
          padding: 15px; 
          border-left: 3px solid var(--gold-prime); 
          font-family: monospace; 
          font-size: 10px; 
          color: #555; 
          backdrop-filter: blur(10px); 
        }

        .hud-stat {
          margin-bottom: 5px; 
        }

        .active-pulse {
          display: inline-block; 
          width: 8px; 
          height: 8px; 
          background: var(--gold-prime); 
          border-radius: 50%; 
          animation: pulse 2s ease-in-out infinite; 
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        /* CINEMATIC GRAIN */
        .cinematic-overlay-grain {
          position: fixed; 
          inset: 0; 
          background-image: url('https://grainy-gradients.vercel.app/noise.svg'); 
          opacity: 0.18; 
          pointer-events: none; 
          z-index: 1000; 
        }

        /* NAVIGATION STYLING */
        .hud-navigation {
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

        .brand-logo {
          font-size: 24px; 
          font-weight: 900; 
          letter-spacing: -0.05em; 
        }

        .nav-links {
          display: flex; 
          gap: 20px; 
        }

        .contact-trigger {
          padding: 8px 16px; 
          font-size: 10px; 
          font-weight: 800; 
          letter-spacing: 2px; 
          color: #777; 
          border: 1px solid var(--gold-prime); 
          background: transparent; 
          cursor: pointer; 
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .master-title {
            font-size: clamp(1.5rem, 6vw, 3rem); 
          }

          .strategic-brief {
            max-width: 100%; 
            font-size: 16px; 
          }

          .tab-command-center {
            margin-top: 30px; 
          }

          .active-glider {
            width: 120px; 
          }
        }
      `}</style>
    </>
  );
};

export default AventiousUniverseUltimate;
