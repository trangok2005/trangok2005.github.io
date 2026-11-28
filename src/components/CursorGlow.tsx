import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const reducedMotion = useReducedMotion();
  const [hasFinePointer] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia('(pointer: fine)').matches,
  );
  const pointerX = useMotionValue(-600);
  const pointerY = useMotionValue(-600);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24 });

  useEffect(() => {
    if (!hasFinePointer || reducedMotion) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [hasFinePointer, reducedMotion, pointerX, pointerY]);

  if (!hasFinePointer || reducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70]"
      style={{ x: smoothX, y: smoothY }}
    >
      <div className="h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-brand opacity-[0.12] blur-2xl" />
    </motion.div>
  );
}
