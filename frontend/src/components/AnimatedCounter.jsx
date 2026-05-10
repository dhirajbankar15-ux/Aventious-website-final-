import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function parse(val) {
  const m = val.match(/^([0-9.]+)(.*)$/);
  if (!m) return { num: 0, suffix: val, decimals: 0 };
  const num = parseFloat(m[1]);
  const suffix = m[2];
  const decimals = m[1].includes(".") ? m[1].split(".")[1].length : 0;
  return { num, suffix, decimals };
}

export default function AnimatedCounter({ value, duration = 2.2, className = "" }) {
  const { num, suffix, decimals } = parse(value);
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const frame = useRef(0);

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * num);
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(num);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [inView, num, duration]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.floor(display).toString();

  return (
    <span ref={ref} className={className}>
      {formatted}{suffix}
    </span>
  );
}
