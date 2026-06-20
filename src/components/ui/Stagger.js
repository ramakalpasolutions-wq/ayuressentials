'use client';

import { motion } from 'framer-motion';

export function StaggerContainer({ children, className, stagger = 0.1, once = true }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, direction = 'up' }) {
  const offsets = {
    up: { y: 30 },
    left: { x: -30 },
    right: { x: 30 },
    scale: { scale: 0.85 },
  };
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, ...offsets[direction] },
        visible: { opacity: 1, y: 0, x: 0, scale: 1 },
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
