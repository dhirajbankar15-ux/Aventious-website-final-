import { useEffect, useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";

function LightningBolt({
  d,
  delay,
  color = "#FF8C00",
  strokeWidth = 1.5,
}) {
  const controls = useAnimationControls();

  useEffect(() => {
    let timeout;

    const flash = async () => {
      await controls.start({
        opacity: [0, 1, 0.6, 1, 0],
        pathLength: [0, 1, 1, 1, 1],
        transition: { duration: 0.35, ease: "easeOut" },
      });
      const next = Math.random() * 4000 + 1500;
      timeout = setTimeout(flash, next);
    };

    timeout = setTimeout(flash, delay);
    return () => clearTimeout(timeout);
  }, [controls, delay]);

  return (
    <motion.path
      d={d}
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ opacity: 0, pathLength: 0 }}
      animate={controls}
      style={{ filter: `drop-shadow(0 0 6px ${color}) drop-shadow(0 0 16px ${color}80)` }}
    />
  );
}

function ElectricArc({
  x,
  y,
  delay,
}) {
  const controls = useAnimationControls();

  useEffect(() => {
    let timeout;

    const spark = async () => {
      await controls.start({
        opacity: [0, 1, 0],
        scale: [0.5, 1.2, 0.8],
        transition: { duration: 0.25, ease: "easeOut" },
      });
      const next = Math.random() * 3000 + 2000;
      timeout = setTimeout(spark, next);
    };

    timeout = setTimeout(spark, delay + Math.random() * 500);
    return () => clearTimeout(timeout);
  }, [controls, delay]);

  return (
    <motion.circle
      cx={x}
      cy={y}
      r={3}
      fill="#FFA500"
      initial={{ opacity: 0, scale: 0 }}
      animate={controls}
      style={{ filter: "drop-shadow(0 0 8px #FF6B00) drop-shadow(0 0 20px #FF6B0080)" }}
    />
  );
}

export default function LightningEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];

    const addParticle = () => {
      const side = Math.random() > 0.5;
      particles.push({
        x: side ? Math.random() * canvas.width * 0.3 : canvas.width * 0.7 + Math.random() * canvas.width * 0.3,
        y: Math.random() * canvas.height * 0.6,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 0.5,
        life: 0,
        maxLife: Math.random() * 80 + 40,
      });
    };

    let animId;
    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      if (frame % 20 === 0) addParticle();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        if (p.life >= p.maxLife) { particles.splice(i, 1); continue; }

        const alpha = (1 - p.life / p.maxLife) * 0.5;
        const r = 1.5;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
        grd.addColorStop(0, `rgba(255, 160, 0, ${alpha})`);
        grd.addColorStop(1, `rgba(255, 80, 0, 0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#glow)">
          <LightningBolt
            d="M 60 0 L 40 120 L 80 120 L 20 280 L 70 280 L 0 460"
            delay={800}
            color="#FF6B00"
            strokeWidth={1.5}
          />
          <LightningBolt
            d="M 200 50 L 160 200 L 195 200 L 140 370"
            delay={2500}
            color="#FFB300"
            strokeWidth={1}
          />
          <LightningBolt
            d="M 1220 30 L 1240 180 L 1200 180 L 1255 350 L 1210 350 L 1270 520"
            delay={1200}
            color="#FF6B00"
            strokeWidth={1.5}
          />
          <LightningBolt
            d="M 1080 10 L 1100 150 L 1070 150 L 1110 310"
            delay={3500}
            color="#FFB300"
            strokeWidth={1}
          />
          <LightningBolt
            d="M 640 0 L 620 80 L 655 80 L 630 160 L 660 160 L 640 240"
            delay={4000}
            color="#FF8C00"
            strokeWidth={0.8}
          />
          <ElectricArc x={55} y={465} delay={900} />
          <ElectricArc x={80} y={120} delay={2200} />
          <ElectricArc x={1265} y={525} delay={1300} />
          <ElectricArc x={1245} y={180} delay={2800} />
          <ElectricArc x={200} y={200} delay={3600} />
          <ElectricArc x={1105} y={155} delay={4200} />
        </g>
      </svg>

      <div className="absolute top-1/3 left-0 w-32 h-px bg-gradient-to-r from-primary/60 to-transparent animate-[pulse_2s_ease-in-out_infinite]" />
      <div className="absolute top-2/3 right-0 w-32 h-px bg-gradient-to-l from-primary/60 to-transparent animate-[pulse_3s_ease-in-out_infinite]" />
      <div className="absolute top-1/4 left-0 w-16 h-px bg-gradient-to-r from-amber-400/40 to-transparent animate-[pulse_1.5s_ease-in-out_infinite_0.7s]" />
      <div className="absolute top-1/4 right-0 w-20 h-px bg-gradient-to-l from-orange-500/40 to-transparent animate-[pulse_2.5s_ease-in-out_infinite_1s]" />
    </div>
  );
}
