import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

type CountUpProps = {
  value: number;
  className?: string;
};

export default function CountUp({ value, className = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const displayed = inView ? (reducedMotion ? value : count) : 0;

  useEffect(() => {
    if (!inView || reducedMotion) {
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1100;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}
