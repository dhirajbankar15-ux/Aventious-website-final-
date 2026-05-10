import React from 'react';
import { Link } from 'react-router-dom';

const AventiousViewport = () => {
  return (
    <>
      <div className="aventious-viewport">
        <div className="perspective-stage">
          <div className="grid-system"></div>
          <div className="nebula-glow"></div>
          
          <main className="hero-interface">
            <div className="branding-box">
              <span className="tagline">Established 2021 // Gen-5 AI</span>
              <h1 className="glitch-title" data-text="AVENTIOUS">
                <div className="text-drop-container">
                  <span className="text-word word-1">SYNTHESIZING</span>
                  <span className="text-word word-2">HUMAN</span>
                  <span className="text-word word-3">INTENT</span>
                </div>
                <div className="text-drop-container">
                  <span className="text-word word-4 gradient-text">INTO</span>
                  <span className="text-word word-5 gradient-text">AUTONOMOUS</span>
                  <span className="text-word word-6 gradient-text">SCALE.</span>
                </div>
              </h1>
              <p className="mission-statement">
                We bridge the critical gap between high-density IT infrastructure and 
                strategic human talent required to command it.
              </p>
              
              <div className="action-grid">
                <Link to="/contact">
                  <button className="btn-primary">DEPLOY TALENT</button>
                </Link>
                <Link to="/about">
                  <button className="btn-secondary">OUR GENESIS</button>
                </Link>
              </div>
            </div>

            <div className="artifact-container">
              <div className="artifact-wrapper">
                <img src="no background image.png" alt="Aventious 3D" className="main-artifact" />
                <div className="artifact-reflection"></div>
              </div>
              <div className="hud-display">
                <div className="hud-line"><span>STATUS:</span> <span className="active">OPTIMIZED</span></div>
              </div>
            </div>
          </main>
        </div>

        <div className="film-grain"></div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;700;900&display=swap');

        :root {
          --orange: #f97316;
          --yellow: #fbbf24;
          --bg: #030303;
        }

        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }

        body { 
          background: var(--bg); 
          font-family: 'Inter', sans-serif; 
          overflow: hidden;
        }

        .aventious-viewport {
          position: relative;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          background: #030303;
          perspective: 2000px; /* Deepest 3D Room */
        }

        /* THE 3D STAGE */
        .perspective-stage {
          height: 100%;
          perspective: 1200px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* THE MOVING FLOOR */
        .grid-system {
          position: absolute;
          width: 200%;
          height: 200%;
          bottom: -50%;
          background-image: 
            linear-gradient(to right, rgba(249, 115, 22, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(249, 115, 22, 0.05) 1px, transparent 1px);
          background-size: 60px 60px;
          transform: rotateX(75deg);
          animation: grid-flow 30s linear infinite;
        }

        @keyframes grid-flow {
          from { transform: rotateX(75deg) translateY(0); }
          to { transform: rotateX(75deg) translateY(60px); }
        }

        .nebula-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(100px);
          top: 20%;
          right: 10%;
          animation: nebula-pulse 8s ease-in-out infinite;
        }

        @keyframes nebula-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }

        /* HERO INTERFACE */
        .hero-interface {
          width: 90%;
          max-width: 1400px;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 40px;
          z-index: 10;
          transform-style: preserve-3d;
        }

        .branding-box {
          transform: translateZ(30px);
        }

        .gradient-text {
          background: linear-gradient(90deg, var(--orange), var(--yellow));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 15px rgba(249, 115, 22, 0.4));
        }

        h1 {
          font-size: clamp(2rem, 5vw, 6rem);
          font-weight: 900;
          color: white;
          line-height: 0.9;
          margin-bottom: 20px;
          transform: translateZ(50px);
        }

        .text-drop-container {
          display: inline-block;
          margin-right: 0.5rem;
        }

        .text-word {
          display: inline-block;
          opacity: 0;
          transform: translateX(100vw) translateY(-50vh) rotate(45deg);
          animation: textDrop 2s ease-out forwards;
        }

        .word-1 { animation-delay: 0.5s; }
        .word-2 { animation-delay: 1s; }
        .word-3 { animation-delay: 1.5s; }
        .word-4 { animation-delay: 2s; }
        .word-5 { animation-delay: 2.5s; }
        .word-6 { animation-delay: 3s; }

        @keyframes textDrop {
          0% {
            transform: translateX(100vw) translateY(-50vh) rotate(45deg);
            opacity: 0;
          }
          60% {
            transform: translateX(0) translateY(0) rotate(0deg);
            opacity: 1;
          }
          70% {
            transform: translateX(0) translateY(-30px) rotate(-2deg);
            opacity: 1;
          }
          75% {
            transform: translateX(0) translateY(0) rotate(0deg);
            opacity: 1;
          }
          80% {
            transform: translateX(0) translateY(-15px) rotate(1deg);
            opacity: 1;
          }
          85% {
            transform: translateX(0) translateY(0) rotate(0deg);
            opacity: 1;
          }
          90% {
            transform: translateX(0) translateY(-8px) rotate(-0.5deg);
            opacity: 1;
          }
          95% {
            transform: translateX(0) translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateX(0) translateY(0) rotate(0deg);
            opacity: 1;
          }
        }

        .tagline {
          color: var(--orange);
          letter-spacing: 0.4em;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 10px;
          display: block;
        }

        .mission-statement {
          color: #888;
          max-width: 450px;
          font-size: 18px;
          font-weight: 300;
          margin-bottom: 40px;
        }

        .action-grid {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .artifact-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transform: translateZ(50px);
        }

        .artifact-wrapper {
          position: relative;
          transform-style: preserve-3d;
          animation: artifact-float 8s ease-in-out infinite;
        }

        .main-artifact {
          width: 100%;
          max-width: 550px;
          filter: 
            drop-shadow(0 0 60px rgba(249, 115, 22, 0.9))
            drop-shadow(0 0 100px rgba(255, 184, 0, 0.5))
            drop-shadow(0 15px 35px rgba(0, 0, 0, 0.7));
          transform: translateZ(100px);
          opacity: 0;
          visibility: hidden;
          animation: 
            logoEntranceFromLeft 4s ease-out 4s forwards,
            logoHeartbeatLimited 1.5s cubic-bezier(0.4, 0, 0.6, 1) 8s;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          will-change: transform, filter;
        }

        .main-artifact:hover {
          transform: 
            translateZ(180px) 
            scale(1.08) 
            rotateZ(5deg);
          filter: 
            drop-shadow(0 0 100px rgba(249, 115, 22, 1))
            drop-shadow(0 0 150px rgba(255, 184, 0, 0.7))
            drop-shadow(0 25px 50px rgba(0, 0, 0, 0.8));
        }

        @keyframes logoEntrance {
          0% {
            transform: translateX(-200vw) translateY(-100vh) scale(0.3);
            opacity: 0;
            filter: drop-shadow(0 0 20px rgba(249, 115, 22, 0.3));
          }
          10% {
            transform: translateX(-150vw) translateY(-80vh) scale(0.4);
            opacity: 0.2;
            filter: drop-shadow(0 0 30px rgba(249, 115, 22, 0.4));
          }
          25% {
            transform: translateX(-100vw) translateY(-60vh) scale(0.5);
            opacity: 0.4;
            filter: drop-shadow(0 0 40px rgba(249, 115, 22, 0.5));
          }
          40% {
            transform: translateX(-50vw) translateY(-40vh) scale(0.6);
            opacity: 0.6;
            filter: drop-shadow(0 0 50px rgba(249, 115, 22, 0.6));
          }
          55% {
            transform: translateX(0vw) translateY(-20vh) scale(0.7);
            opacity: 0.8;
            filter: drop-shadow(0 0 60px rgba(249, 115, 22, 0.7));
          }
          70% {
            transform: translateX(20vw) translateY(-10vh) scale(0.8);
            opacity: 0.9;
            filter: drop-shadow(0 0 70px rgba(249, 115, 22, 0.8));
          }
          85% {
            transform: translateX(10vw) translateY(-5vh) scale(0.9);
            opacity: 1;
            filter: drop-shadow(0 0 80px rgba(249, 115, 22, 0.9));
          }
          100% {
            transform: translateZ(100px) translateY(0) scale(1);
            opacity: 1;
            filter: 
              drop-shadow(0 0 60px rgba(249, 115, 22, 0.9))
              drop-shadow(0 0 100px rgba(255, 184, 0, 0.5))
              drop-shadow(0 15px 35px rgba(0, 0, 0, 0.7));
          }
        }

        .main-artifact:hover {
          transform: 
            translateZ(180px) 
            scale(1.08) 
            rotateZ(5deg);
          filter: 
            drop-shadow(0 0 100px rgba(249, 115, 22, 1))
            drop-shadow(0 0 150px rgba(255, 184, 0, 0.7))
            drop-shadow(0 25px 50px rgba(0, 0, 0, 0.8));
        }

        @keyframes logoHeartbeatLimited {
          0% { 
            transform: translateZ(100px) scale(1); 
            filter: 
              drop-shadow(0 0 60px rgba(249, 115, 22, 0.9))
              drop-shadow(0 0 100px rgba(255, 184, 0, 0.5));
          }
          15% { 
            transform: translateZ(130px) scale(1.08); 
            filter: 
              drop-shadow(0 0 90px rgba(249, 115, 22, 1))
              drop-shadow(0 0 140px rgba(255, 184, 0, 0.7));
          }
          30% { 
            transform: translateZ(110px) scale(1.02); 
            filter: 
              drop-shadow(0 0 70px rgba(249, 115, 22, 0.95))
              drop-shadow(0 0 110px rgba(255, 184, 0, 0.55));
          }
          45% { 
            transform: translateZ(125px) scale(1.06); 
            filter: 
              drop-shadow(0 0 85px rgba(249, 115, 22, 0.98))
              drop-shadow(0 0 125px rgba(255, 184, 0, 0.62));
          }
          60% { 
            transform: translateZ(105px) scale(1.01); 
            filter: 
              drop-shadow(0 0 65px rgba(249, 115, 22, 0.92))
              drop-shadow(0 0 105px rgba(255, 184, 0, 0.52));
          }
          75% { 
            transform: translateZ(120px) scale(1.04); 
            filter: 
              drop-shadow(0 0 80px rgba(249, 115, 22, 0.97))
              drop-shadow(0 0 120px rgba(255, 184, 0, 0.58));
          }
          90% { 
            transform: translateZ(110px) scale(1.02); 
            filter: 
              drop-shadow(0 0 70px rgba(249, 115, 22, 0.94))
              drop-shadow(0 0 110px rgba(255, 184, 0, 0.54));
          }
          100% { 
            transform: translateZ(100px) scale(1); 
            filter: 
              drop-shadow(0 0 60px rgba(249, 115, 22, 0.9))
              drop-shadow(0 0 100px rgba(255, 184, 0, 0.5));
          }
        }

        @keyframes logoEntranceFromLeft {
          0% {
            transform: translateX(0vw) translateY(0vh) scale(8) translateZ(-800px);
            opacity: 0;
            visibility: hidden;
            filter: drop-shadow(0 0 20px rgba(249, 115, 22, 0.3));
          }
          5% {
            transform: translateX(0vw) translateY(0vh) scale(7) translateZ(-700px);
            opacity: 0.1;
            visibility: visible;
            filter: drop-shadow(0 0 30px rgba(249, 115, 22, 0.4));
          }
          10% {
            transform: translateX(0vw) translateY(0vh) scale(7) translateZ(-700px);
            opacity: 0.1;
            visibility: visible;
            filter: drop-shadow(0 0 30px rgba(249, 115, 22, 0.4));
          }
          20% {
            transform: translateX(0vw) translateY(0vh) scale(6) translateZ(-600px);
            opacity: 0.2;
            visibility: visible;
            filter: drop-shadow(0 0 40px rgba(249, 115, 22, 0.5));
          }
          30% {
            transform: translateX(0vw) translateY(0vh) scale(5) translateZ(-500px);
            opacity: 0.4;
            visibility: visible;
            filter: drop-shadow(0 0 50px rgba(249, 115, 22, 0.6));
          }
          40% {
            transform: translateX(0vw) translateY(0vh) scale(4) translateZ(-400px);
            opacity: 0.6;
            visibility: visible;
            filter: drop-shadow(0 0 60px rgba(249, 115, 22, 0.7));
          }
          50% {
            transform: translateX(0vw) translateY(0vh) scale(3) translateZ(-300px);
            opacity: 0.8;
            visibility: visible;
            filter: drop-shadow(0 0 70px rgba(249, 115, 22, 0.8));
          }
          60% {
            transform: translateX(0vw) translateY(0vh) scale(2.5) translateZ(-200px);
            opacity: 0.9;
            visibility: visible;
            filter: drop-shadow(0 0 80px rgba(249, 115, 22, 0.9));
          }
          70% {
            transform: translateX(0vw) translateY(0vh) scale(2) translateZ(-100px);
            opacity: 1;
            visibility: visible;
            filter: drop-shadow(0 0 85px rgba(249, 115, 22, 0.95));
          }
          80% {
            transform: translateX(0vw) translateY(0vh) scale(1.5) translateZ(-50px);
            opacity: 1;
            visibility: visible;
            filter: drop-shadow(0 0 90px rgba(249, 115, 22, 0.98));
          }
          90% {
            transform: translateX(0vw) translateY(0vh) scale(1.2) translateZ(-20px);
            opacity: 1;
            visibility: visible;
            filter: 
              drop-shadow(0 0 95px rgba(249, 115, 22, 0.99))
              drop-shadow(0 0 120px rgba(255, 184, 0, 0.6));
          }
          100% {
            transform: translateZ(100px) translateY(0) scale(1) rotate(0deg);
            opacity: 1;
            visibility: visible;
            filter: 
              drop-shadow(0 0 60px rgba(249, 115, 22, 0.9))
              drop-shadow(0 0 100px rgba(255, 184, 0, 0.5))
              drop-shadow(0 15px 35px rgba(0, 0, 0, 0.7));
          }
        }

        @keyframes logoOrbit {
          0% { 
            transform: translateZ(100px) rotateY(0deg) rotateX(0deg); 
          }
          25% { 
            transform: translateZ(120px) rotateY(90deg) rotateX(5deg); 
          }
          50% { 
            transform: translateZ(100px) rotateY(180deg) rotateX(0deg); 
          }
          75% { 
            transform: translateZ(120px) rotateY(270deg) rotateX(-5deg); 
          }
          100% { 
            transform: translateZ(100px) rotateY(360deg) rotateX(0deg); 
          }
        }

        @keyframes logoBreath {
          0% { 
            filter: 
              drop-shadow(0 0 60px rgba(249, 115, 22, 0.9))
              drop-shadow(0 0 100px rgba(255, 184, 0, 0.5))
              drop-shadow(0 15px 35px rgba(0, 0, 0, 0.7));
          }
          100% { 
            filter: 
              drop-shadow(0 0 80px rgba(249, 115, 22, 1))
              drop-shadow(0 0 130px rgba(255, 184, 0, 0.6))
              drop-shadow(0 20px 45px rgba(0, 0, 0, 0.8));
          }
        }

        /* Feather Wings */
        .feather-wings {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200%;
          height: 200%;
          pointer-events: none;
          animation: wingFlutter 3s ease-in-out infinite;
          z-index: -1;
        }

        .wing {
          position: absolute;
          width: 150px;
          height: 300px;
          background: linear-gradient(135deg, 
            rgba(255, 255, 255, 0.1) 0%, 
            rgba(255, 184, 0, 0.2) 50%, 
            rgba(249, 115, 22, 0.1) 100%);
          border-radius: 50% 10% 50% 10%;
          filter: blur(2px);
          opacity: 0.8;
        }

        .wing-left {
          left: -100px;
          transform: rotate(-30deg);
          animation: leftWingFlap 2s ease-in-out infinite;
        }

        .wing-right {
          right: -100px;
          transform: rotate(30deg) scaleX(-1);
          animation: rightWingFlap 2s ease-in-out infinite;
        }

        @keyframes wingFlutter {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.1); }
        }

        @keyframes leftWingFlap {
          0%, 100% { transform: rotate(-30deg); }
          50% { transform: rotate(-40deg); }
        }

        @keyframes rightWingFlap {
          0%, 100% { transform: rotate(30deg) scaleX(-1); }
          50% { transform: rotate(40deg) scaleX(-1); }
        }

        /* Parachute */
        .parachute-container {
          position: absolute;
          top: -200px;
          left: 50%;
          transform: translateX(-50%);
          animation: parachuteFloat 8s ease-out forwards;
          z-index: 10;
        }

        .parachute {
          width: 200px;
          height: 100px;
          position: relative;
          animation: parachuteOpen 8s ease-out forwards;
        }

        .parachute-panel {
          position: absolute;
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, 
            rgba(255, 255, 255, 0.8) 0%, 
            rgba(249, 115, 22, 0.3) 100%);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50% 50% 0 50%;
          transform-origin: bottom right;
        }

        .panel-1 {
          transform: rotate(0deg);
          animation: panelFloat 3s ease-in-out infinite;
        }

        .panel-2 {
          transform: rotate(90deg);
          animation: panelFloat 3s ease-in-out infinite 0.5s;
        }

        .panel-3 {
          transform: rotate(180deg);
          animation: panelFloat 3s ease-in-out infinite 1s;
        }

        .panel-4 {
          transform: rotate(270deg);
          animation: panelFloat 3s ease-in-out infinite 1.5s;
        }

        .parachute-strings {
          position: absolute;
          top: 100px;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 200px;
        }

        .string {
          position: absolute;
          width: 1px;
          height: 200px;
          background: linear-gradient(to bottom, 
            rgba(255, 255, 255, 0.6) 0%, 
            rgba(255, 255, 255, 0.1) 100%);
          transform-origin: top;
        }

        .string-1 { transform: rotate(-15deg); }
        .string-2 { transform: rotate(-5deg); }
        .string-3 { transform: rotate(5deg); }
        .string-4 { transform: rotate(15deg); }

        @keyframes parachuteFloat {
          0% {
            transform: translateX(-50%) translateY(0) scale(0.5);
            opacity: 0;
          }
          50% {
            transform: translateX(-50%) translateY(100px) scale(0.8);
            opacity: 1;
          }
          85% {
            transform: translateX(-50%) translateY(200px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(-50%) translateY(300px) scale(0);
            opacity: 0;
          }
        }

        @keyframes parachuteOpen {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          20% {
            transform: scale(0.5);
            opacity: 0.5;
          }
          50% {
            transform: scale(1);
            opacity: 1;
          }
          85% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(0);
            opacity: 0;
          }
        }

        @keyframes panelFloat {
          0%, 100% { transform: rotate(var(--rotation)) translateY(0); }
          50% { transform: rotate(var(--rotation)) translateY(-5px); }
        }

        .artifact-reflection {
          position: absolute;
          bottom: -30px;
          left: 50%;
          transform: translateX(-50%) rotateX(90deg);
          width: 200px;
          height: 40px;
          background: rgba(249, 115, 22, 0.1);
          border-radius: 50%;
          filter: blur(20px);
        }

        .hud-display {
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

        .hud-line {
          margin-bottom: 5px;
        }

        .active { 
          color: #4ade80; 
        }

        .btn-primary {
          background: var(--orange);
          color: white;
          border: none;
          padding: 18px 35px;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          box-shadow: 0 8px 0 #9a3412;
          transition: 0.2s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-primary:active {
          transform: translateY(4px);
          box-shadow: 0 4px 0 #9a3412;
        }

        .btn-secondary {
          background: transparent;
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
          padding: 18px 35px;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: 0.2s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          border-color: var(--orange);
        }

        .film-grain {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.15;
          pointer-events: none;
          z-index: 999;
        }

        @media (max-width: 768px) {
          .hero-interface {
            grid-template-columns: 1fr;
            gap: 30px;
            text-align: center;
          }

          .branding-box {
            order: 2;
          }

          .artifact-container {
            order: 1;
          }

          h1 {
            font-size: clamp(1.5rem, 8vw, 3rem);
          }

          .mission-statement {
            max-width: 100%;
            font-size: 16px;
          }

          .action-grid {
            justify-content: center;
          }

          .main-artifact {
            max-width: 350px;
          }
        }
      `}</style>
    </>
  );
};

export default AventiousViewport;
