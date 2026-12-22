import React from 'react';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../hooks/useMotionPreference';

// The content remains visible by default; the entrance replays when it returns to view.
export default function Reveal({ children, className = '', index = 0, direction = 'up', onPointerEnter, onPointerLeave }) {
  const reduced = useMotionPreference();
  const x = { left: -22, right: 22 }[direction] || 0;
  const y = { down: -18, up: 18 }[direction] || 0;
  return (
    <motion.div
      className={className}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      initial={false}
      whileInView={reduced || !window.IntersectionObserver ? undefined : { opacity: [0, 1], x: [x, 0], y: [y, 0] }}
      viewport={{ amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.28), ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
