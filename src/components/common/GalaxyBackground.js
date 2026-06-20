'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  size: 2 + Math.random() * 4,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: 6 + Math.random() * 8,
  delay: Math.random() * 6,
  color: i % 3 === 0 ? '#E8B412' : i % 3 === 1 ? '#4A7C59' : '#F4CC35',
}));

export default function GalaxyBackground({ className = '', mouseReactive = false }) {
  const containerRef = useRef(null);
  const orbRef = useRef(null);

  useEffect(() => {
    if (!mouseReactive) return;
    const handleMove = (e) => {
      if (!containerRef.current || !orbRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 40;
      orbRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    const node = containerRef.current;
    node?.addEventListener('mousemove', handleMove);
    return () => node?.removeEventListener('mousemove', handleMove);
  }, [mouseReactive]);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="absolute inset-0 stars opacity-60" />
      <div
        ref={orbRef}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gold-500/10 blur-[120px] transition-transform duration-700 ease-out"
      />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-forest-600/10 blur-[100px]" />
      <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full bg-earth-500/8 blur-[90px]" />

      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -40, 0, 30, 0],
            x: [0, 25, -15, 10, 0],
            opacity: [0.3, 0.9, 0.5, 0.8, 0.3],
            scale: [1, 1.3, 0.8, 1.1, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
