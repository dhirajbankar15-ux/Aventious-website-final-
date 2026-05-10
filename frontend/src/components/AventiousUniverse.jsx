import React, { useEffect, useState } from 'react';

const AventiousUniverse = () => {
  const [activeTab, setActiveTab] = useState('0');

  useEffect(() => {
    // 3D ENGINE: MOUSE-DRIVEN PARALLAX
    const handleMouseMove = (e) => {
      const root = document.getElementById('parallax-root');
      const layers = document.querySelectorAll('.layer');
      
      const x = (window.innerWidth / 2 - e.pageX) / 20;
      const y = (window.innerHeight / 2 - e.pageY) / 20;

      layers.forEach(layer => {
        const depth = parseFloat(layer.getAttribute('data-depth'));
        const movementX = x * depth;
        const movementY = y * depth;
        layer.style.transform = `translate3d(${movementX}px, ${movementY}px, 0) rotateY(${x/2}deg) rotateX(${-y/2}deg)`;
      });
    };

    // TAB GLIDER SYSTEM
    const handleTabClick = (e) => {
      const btns = document.querySelectorAll('.t-btn');
      const glider = document.querySelector('.glider');
      
      btns.forEach(btn => btn.classList.remove('active'));
      e.currentTarget.classList.add('active');
      
      glider.style.left = e.currentTarget.offsetLeft + 'px';
      glider.style.width = e.currentTarget.offsetWidth + 'px';
      
      setActiveTab(e.currentTarget.getAttribute('data-tab'));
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

      document.querySelectorAll('.layer').forEach(el => {
        el.classList.add('reveal-3d');
        observer.observe(el);
      });
    }, []);

    return (
    <>
      <div className="aventious-3d-universe" id="parallax-root">
        {/* SPACE GRID BACKGROUND */}
        <div className="space-grid"></div>
        <div className="nebula-radial"></div>

        {/* HUD NAVIGATION */}
        <nav className="hud-nav">
          <div className="nav-logo">AVENTIOUS</div>
          <div className="nav-links">
            <span className="nav-item">SOLUTIONS</span>
            <span className="nav-item">GENESIS</span>
            <span className="nav-item">CONTACT</span>
          </div>
        </nav>

        {/* MAIN 3D STAGE */}
        <main className="master-stage">
          {/* TEXT LAYER */}
          <div className="layer text-layer" data-depth="0.15">
            <div className="tag-hologram">PROTOCOL 2021-2026 // ACTIVE</div>
            <h1 className="kinetic-title">
              THE ARCHITECTURE OF<br />
              <span className="reveal-text">HUMAN CAPABILITY.</span>
            </h1>
            <p className="mission-text">
              We engineer systems that command the next era of IT.
            </p>
            
            {/* TAB CONSOLE */}
            <div className="tab-console">
              <div className="glider"></div>
              <button 
                className={`t-btn ${activeTab === '0' ? 'active' : ''}`} 
                data-tab="0"
                onClick={handleTabClick}
              >
                DEPLOY TALENT
              </button>
              <button 
                className={`t-btn ${activeTab === '1' ? 'active' : ''}`} 
                data-tab="1"
                onClick={handleTabClick}
              >
                OUR GENESIS
              </button>
            </div>
          </div>

          {/* 3D ARTIFACT LAYER */}
          <div className="layer logo-layer" data-depth="0.4">
            <div className="artifact-glow"></div>
            <img 
              src="no background image.png" 
              alt="Aventious Logo" 
              className="main-3d-artifact"
            />
            <div className="hud-metrics">
              <div className="m-line"><span>LATENCY</span> <span>0.03ms</span></div>
              <div className="m-line"><span>UPTIME</span> <span>99.9%</span></div>
            </div>
          </div>
        </main>

        {/* FILM GRAIN OVERLAY */}
        <div className="film-grain"></div>
      </div>

      <style jsx>{`
        :root {
          --orange: #ff6b00;
          --yellow: #ffb800;
          --bg: #030303;
        }

        body { 
          background: var(--bg); 
          color: #fff; 
          font-family: 'Inter', sans-serif; 
          overflow: hidden; 
        }

        /* THE 3D UNIVERSE STYLING */
        .aventious-3d-universe {
          height: 100vh; 
          width: 100vw; 
          perspective: 2000px; 
          overflow: hidden;
          position: relative;
        }

        .space-grid {
          position: absolute; 
          inset: -100px; 
          background-image: 
            linear-gradient(to right, rgba(255,107,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,107,0,0.05) 1px, transparent 1px);
          background-size: 80px 80px; 
          transform: rotateX(60deg) translateZ(-200px); 
          animation: gridMove 10s linear infinite;
        }

        .nebula-radial {
          position: absolute; 
          width: 600px; 
          height: 600px; 
          background: radial-gradient(circle, rgba(255,107,0,0.1) 0%, transparent 70%); 
          border-radius: 50%; 
          filter: blur(100px); 
          top: 20%; 
          right: 10%; 
          animation: nebulaPulse 8s ease-in-out infinite;
        }

        @keyframes gridMove {
          from { background-position: 0 0; }
          to { background-position: 0 80px; }
        }

        @keyframes millionDollar {
          0% { 
            background-position: 0 0;
            box-shadow: 0 0 0 rgba(255,215,0,0.8);
          }
          50% { 
            background-position: 0 100%;
            box-shadow: 0 0 50px rgba(255,215,0,0.8);
          }
          100% { 
            background-position: 0 0;
            box-shadow: 0 0 100px rgba(255,215,0,1);
          }
        }

        @keyframes nebulaPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }

        /* THE HUD NAVIGATION */
        .hud-nav {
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

        .nav-logo {
          font-size: 24px; 
          font-weight: 900; 
          letter-spacing: -0.05em; 
        }

        .nav-item { 
          font-size: 10px; 
          font-weight: 800; 
          letter-spacing: 4px; 
          cursor: pointer; 
          color: #666; 
        }

        .nav-item:hover { 
          color: var(--orange); 
        }

        /* THE MASTER 3D STAGE */
        .master-stage {
          height: 100%; 
          width: 100%; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          transform-style: preserve-3d;
        }

        .layer {
          position: absolute; 
          transition: transform 0.1s ease-out; 
        }

        .tag-hologram {
          font-size: clamp(3rem, 8vw, 7rem); 
          font-weight: 900; 
          line-height: 0.85; 
          letter-spacing: -0.04em;
        }

        .reveal-text {
          background: linear-gradient(90deg, var(--orange), var(--yellow)); 
          -webkit-background-clip: text; 
          -webkit-text-fill-color: transparent; 
          background-clip: text; 
          filter: drop-shadow(0 0 30px rgba(255,107,0,0.4)); 
        }

        .mission-text {
          color: #ccc; 
          max-width: 450px; 
          font-size: 18px; 
          font-weight: 300; 
          margin-bottom: 40px;
        }

        /* THE TAB CONSOLE */
        .tab-console {
          background: rgba(255,255,255,0.03); 
          border: 1px solid rgba(255,255,255,0.1); 
          padding: 5px; 
          position: relative; 
          margin-top: 40px; 
          display: flex; 
          width: fit-content;
        }

        .t-btn {
          padding: 15px 30px; 
          font-weight: 900; 
          font-size: 10px; 
          letter-spacing: 2px; 
          color: #666; 
          z-index: 2; 
          transition: 0.4s cubic-bezier(0.23, 1, 0.32, 1); 
          cursor: pointer; 
          background: transparent; 
          border: none; 
          text-transform: uppercase;
        }

        .t-btn.active { 
          color: white; 
        }

        .glider {
          position: absolute; 
          height: calc(100% - 10px); 
          width: 160px; 
          background: var(--orange); 
          left: 5px; 
          top: 5px; 
          transition: 0.5s cubic-bezier(0.23, 1, 0.32, 1); 
          z-index: 1; 
          box-shadow: 0 0 25px rgba(249,115,22,0.4); 
        }

        /* THE 3D ARTIFACT */
        .logo-layer {
          transform: translateZ(100px); 
        }

        .artifact-glow {
          position: absolute; 
          width: 600px; 
          height: 600px; 
          background: radial-gradient(circle, rgba(255,107,0,0.1) 0%, transparent 70%); 
          border-radius: 50%; 
          filter: blur(100px); 
          top: 50%; 
          left: 50%; 
          transform: translate(-50%, -50%); 
        }

        .main-3d-artifact {
          width: 100%; 
          max-width: 600px; 
          filter: drop-shadow(0 0 60px rgba(249,115,22,0.5)); 
          animation: artifactFloat 6s ease-in-out infinite;
        }

        @keyframes artifactFloat {
          0%, 100% { transform: translateZ(100px) translateY(0); }
          50% { transform: translateZ(250px) translateY(-40px); }
        }

        .hud-metrics {
          position: absolute; 
          bottom: -20px; 
          right: 0; 
          background: rgba(255,255,255,0.03); 
          padding: 15px; 
          border-left: 3px solid var(--orange); 
          font-family: monospace; 
          font-size: 10px; 
          color: #555; 
          backdrop-filter: blur(10px); 
        }

        .m-line {
          margin-bottom: 5px; 
        }

        /* FILM GRAIN OVERLAY */
        .film-grain {
          position: fixed; 
          inset: 0; 
          background-image: url('https://grainy-gradients.vercel.app/noise.svg'); 
          opacity: 0.15; 
          pointer-events: none; 
          z-index: 999; 
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .tag-hologram {
            font-size: clamp(1.5rem, 6vw, 3rem);
          }

          .mission-text {
            max-width: 100%;
            font-size: 16px;
          }

          .tab-console {
            margin-top: 20px;
          }

          .t-btn {
            padding: 12px 20px;
            font-size: 9px;
          }

          .glider {
            width: 120px;
          }
        }
      `}</style>
    </>
  );
};

export default AventiousUniverse;
