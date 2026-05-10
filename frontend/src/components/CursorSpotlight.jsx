import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorSpotlight() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);

  const springX = useSpring(x, { damping: 45, stiffness: 180, mass: 0.6 });
  const springY = useSpring(y, { damping: 45, stiffness: 180, mass: 0.6 });

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <>
      {/* Large ambient trail */}
      <motion.div
        className="fixed pointer-events-none z-[2]"
        style={{
          left: springX,
          top: springY,
          x: "-50%",
          y: "-50%",
          width: 900,
          height: 900,
          background:
            "radial-gradient(circle, rgba(255,130,0,0.055) 0%, rgba(255,80,0,0.025) 35%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      {/* Tight inner glow */}
      <motion.div
        className="fixed pointer-events-none z-[2]"
        style={{
          left: x,
          top: y,
          x: "-50%",
          y: "-50%",
          width: 160,
          height: 160,
          background:
            "radial-gradient(circle, rgba(255,150,0,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
    </>
  );
}
