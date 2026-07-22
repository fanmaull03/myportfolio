import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const firstMove = useRef(true);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const ringX = useSpring(mx, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(my, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia || !window.matchMedia('(pointer:fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('cursor-none');

    const onMove = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (firstMove.current) {
        firstMove.current = false;
        setVisible(true);
      }
      setHovering(!!e.target.closest('[data-cursor-hover]'));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.classList.remove('cursor-none');
    };
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: 38,
          height: 38,
          borderWidth: 1.5,
          borderStyle: 'solid',
          borderColor: hovering ? '#22d3ee' : 'rgba(167,139,250,.6)',
          background: hovering ? 'rgba(34,211,238,.15)' : 'transparent',
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.7 : 1,
        }}
        transition={{ scale: { type: 'spring', stiffness: 300, damping: 20 }, opacity: { duration: 0.3 } }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          x: mx,
          y: my,
          translateX: '-50%',
          translateY: '-50%',
          width: 6,
          height: 6,
          background: hovering ? '#22d3ee' : '#f472b6',
          boxShadow: '0 0 10px rgba(244,114,182,.7)',
          opacity: visible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.3 } }}
      />
    </>
  );
}
