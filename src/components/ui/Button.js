'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

const variants = {
  primary:
    'bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold hover:shadow-[0_0_30px_rgba(232,180,18,0.5)]',
  secondary:
    'glass-gold text-gold-300 border border-gold-500/30 hover:bg-gold-500/10',
  outline:
    'border border-white/20 text-cream hover:border-gold-500/50 hover:bg-white/5',
  ghost: 'text-cream/80 hover:text-gold-400',
  dark: 'bg-black/60 text-cream border border-white/10 hover:border-gold-500/30',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
  xl: 'px-10 py-5 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  className,
  as: Component = 'button',
  ...props
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.25}px, ${y * 0.4}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0,0)';
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="magnetic inline-block"
      whileTap={{ scale: 0.96 }}
    >
      <Component
        data-cursor-hover
        className={cn(
          'btn-shimmer relative inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
}
