import React, { useState } from 'react';

const TabConsole = ({ tabs = [
    { id: 'talent', label: 'DEPLOY TALENT', content: '// ACCESS TOP 1% VETTED IT ARCHITECTS & GEN-5 AI ENGINEERS' },
    { id: 'systems', label: 'OUR GENESIS', content: '// TRACING THE NEURAL EVOLUTION FROM 2021 TO THE 2025 SYNTHESIS' }
  ], defaultTab = 'talent' }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const switchTab = (event, tabName) => {
    event.preventDefault();
    setActiveTab(tabName);
    
    // Update active button
    document.querySelectorAll('.console-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update glider position
    const glider = document.querySelector('.console-glider');
    const activeBtn = document.querySelector('.console-btn.active');
    if (glider && activeBtn) {
      const btnRect = activeBtn.getBoundingClientRect();
      const containerRect = activeBtn.parentElement.getBoundingClientRect();
      glider.style.width = `${btnRect.width}px`;
      glider.style.left = `${btnRect.left - containerRect.left}px`;
    }
    
    // Update content panels
    document.querySelectorAll('.tab-content').forEach(panel => {
      panel.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
  };

  return (
    <>
      <div className="command-center mt-10">
        <div className="tab-console">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              className={`console-btn ${activeTab === tab.id ? 'active' : ''}`} 
              onClick={(e) => switchTab(e, tab.id)}
            >
              {tab.label}
            </button>
          ))}
          <div className="console-glider"></div>
        </div>
      </div>

      <div className="tab-view-stage">
        {tabs.map((tab) => (
          <div key={tab.id} id={tab.id} className={`tab-content ${activeTab === tab.id ? 'active' : ''}`}>
            <p>{tab.content}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        /* 3D SCROLL ENTRANCE ENGINE */
        .reveal-3d {
          opacity: 0;
          transform: translateZ(-200px) rotateX(15deg);
          transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal-3d.visible {
          opacity: 1;
          transform: translateZ(0) rotateX(0);
        }

        /* THE COMMAND CENTER (TABS) */
        .tab-console {
          display: flex;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4px;
          position: relative;
          width: fit-content;
          backdrop-filter: blur(2px);
        }

        .console-btn {
          padding: 12px 30px;
          font-weight: 900;
          font-size: 10px;
          letter-spacing: 3px;
          color: #666;
          position: relative;
          z-index: 2;
          transition: 0.4s cubic-bezier(0.23, 1, 0.32, 1);
          cursor: pointer;
          background: transparent;
          border: none;
          text-transform: uppercase;
        }

        .console-btn.active { 
          color: white; 
        }

        .console-glider {
          position: absolute;
          height: calc(100% - 8px);
          width: 160px;
          background: var(--orange);
          top: 4px;
          left: 4px;
          transition: 0.5s cubic-bezier(0.23, 1, 0.32, 1);
          z-index: 1;
          box-shadow: 0 0 30px rgba(249, 115, 22, 0.4);
        }

        .tab-view-stage {
          margin-top: 20px;
          height: 50px;
          font-family: monospace;
          font-size: 11px;
          color: var(--orange);
          letter-spacing: 1px;
        }

        .tab-content {
          display: none;
          opacity: 0;
          transform: rotateX(-20deg) translateZ(-50px);
          transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(2px);
          border-radius: 20px;
          overflow: hidden;
          padding: 40px;
        }

        .tab-content.active { 
          display: block; 
          opacity: 1;
          transform: rotateX(0deg) translateZ(0);
        }

        @keyframes panelRotate {
          0% { 
            opacity: 0; 
            transform: rotateX(-20deg) translateZ(-50px); 
          }
          100% { 
            opacity: 1; 
            transform: rotateX(0deg) translateZ(0); 
          }
        }

        /* 3D MOUSE HOVER ON ARTIFACT */
        .artifact-container:hover .main-artifact {
          filter: drop-shadow(0 0 80px rgba(249, 115, 22, 0.6));
          transform: translateZ(180px) scale(1.05);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .tab-console {
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
          }

          .console-btn {
            padding: 10px 20px;
            font-size: 9px;
          }

          .tab-view-stage {
            margin-top: 30px;
          }

          .tab-content {
            padding: 20px;
          }
        }
      `}</style>
    </>
  );
};

export default TabConsole;
