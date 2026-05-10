import React from 'react';

const GlobalStyles = () => {
  return (
    <style jsx global>{`
      /* Global Theme Variables */
      :root {
        --orange: #f97316;
        --yellow: #fbbf24;
        --bg: #030303;
        --glass: rgba(255, 255, 255, 0.03);
      }

      /* Base Styles */
      * { 
        margin: 0; 
        padding: 0; 
        box-sizing: border-box; 
      }

      body { 
        background-color: var(--bg); 
        color: #fff;
        font-family: 'Inter', sans-serif; 
        overflow-x: hidden;
        scroll-behavior: smooth;
      }

      /* Global Background Grid */
      .global-grid {
        position: fixed;
        inset: 0;
        background-image: 
          linear-gradient(to right, rgba(249, 115, 22, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(249, 115, 22, 0.03) 1px, transparent 1px);
        background-size: 50px 50px;
        transform: rotateX(60deg) translateY(-20%);
        z-index: -1;
        pointer-events: none;
        animation: grid-flow 30s linear infinite;
      }

      @keyframes grid-flow {
        from { transform: rotateX(60deg) translateY(0); }
        to { transform: rotateX(60deg) translateY(60px); }
      }

      /* Global Nebula Glow */
      .global-glow {
        position: absolute;
        width: 600px;
        height: 600px;
        background: radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%);
        border-radius: 50%;
        filter: blur(100px);
        top: 20%;
        right: 10%;
        animation: nebula-pulse 8s ease-in-out infinite;
        z-index: -1;
      }

      @keyframes nebula-pulse {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.1); }
      }

      /* Global Film Grain */
      .global-grain {
        position: fixed;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        opacity: 0.05;
        pointer-events: none;
        z-index: 1;
      }

      /* 3D Perspective for all sections */
      .perspective-container {
        perspective: 1200px;
        transform-style: preserve-3d;
      }

      /* Common utility classes */
      .gradient-text {
        background: linear-gradient(90deg, var(--orange), var(--yellow));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .glass-effect {
        background: var(--glass);
        border: 1px solid rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(4px);
        transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
      }

      .glass-effect:hover {
        transform: translateZ(20px) scale(1.02);
        border-color: var(--orange);
        background: rgba(249, 115, 22, 0.05);
      }

      /* Responsive adjustments */
      @media (max-width: 768px) {
        .global-grid {
          background-size: 30px 30px;
        }
        
        .global-glow {
          width: 400px;
          height: 400px;
        }
      }
    `}</style>
  );
};

export default GlobalStyles;
