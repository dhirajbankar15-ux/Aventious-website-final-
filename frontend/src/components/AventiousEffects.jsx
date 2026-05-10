import React, { useEffect } from 'react';

const AventiousEffects = () => {
  useEffect(() => {
    // 1. 3D TAB CONTROLLER
    const switchTab = (event, targetId) => {
      const btns = document.querySelectorAll('.console-btn');
      const contents = document.querySelectorAll('.tab-content');
      const glider = document.querySelector('.console-glider');

      // Update Buttons
      btns.forEach(btn => btn.classList.remove('active'));
      event.currentTarget.classList.add('active');

      // Update Glider Position
      glider.style.left = event.currentTarget.offsetLeft + 'px';
      glider.style.width = event.currentTarget.offsetWidth + 'px';

      // Update Content
      contents.forEach(content => content.classList.remove('active'));
      document.getElementById(targetId).classList.add('active');
    };

    // 2. 3D SCROLL REVEAL ENGINE
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('section, .glass-card, .timeline-box').forEach(el => {
      el.classList.add('reveal-3d');
      observer.observe(el);
    });

    // 3. MAGNETIC ARTIFACT EFFECT
    const handleMouseMove = (e) => {
      const artifact = document.querySelector('.artifact-wrapper');
      const x = (window.innerWidth / 2 - e.pageX) / 25;
      const y = (window.innerHeight / 2 - e.pageY) / 25;
      artifact.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => null;
};

export default AventiousEffects;
