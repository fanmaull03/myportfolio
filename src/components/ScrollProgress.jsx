import { motion, useScroll, useSpring } from 'framer-motion';

// Thin gold reading-progress line pinned above everything.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[300] h-[2px] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #22d3ee, #a855f7, #f472b6)',
        boxShadow: '0 0 12px rgba(168,85,247,.55)',
      }}
    />
  );
}
