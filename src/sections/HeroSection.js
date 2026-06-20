'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import GalaxyBackground from '@/components/common/GalaxyBackground';
import Button from '@/components/ui/Button';

const floatingHerbs = [
  { emoji: '🌿', top: '15%', left: '8%', size: 'text-4xl', delay: 0 },
  { emoji: '🍃', top: '65%', left: '6%', size: 'text-3xl', delay: 1.5 },
  { emoji: '🌱', top: '25%', right: '10%', size: 'text-5xl', delay: 0.7 },
  { emoji: '🪷', top: '70%', right: '8%', size: 'text-4xl', delay: 2.2 },
  { emoji: '🌾', top: '45%', left: '4%', size: 'text-2xl', delay: 1 },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center galaxy-bg pt-24 pb-16 overflow-hidden">
      <GalaxyBackground mouseReactive />

      {floatingHerbs.map((herb, i) => (
        <motion.div
          key={i}
          className={`absolute ${herb.size} pointer-events-none hidden md:block opacity-40`}
          style={{ top: herb.top, left: herb.left, right: herb.right }}
          animate={{ y: [0, -20, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 6, delay: herb.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {herb.emoji}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2 mb-6"
          >
            <Sparkles size={14} className="text-gold-400" />
            <span className="text-xs tracking-wide text-gold-300">5000 Years of Ayurvedic Heritage</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-cream mb-6 text-balance"
          >
            Discover the <span className="gradient-text italic">Power</span> of Ancient Ayurveda
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-cream/65 text-lg max-w-xl mb-9 leading-relaxed"
          >
            Premium Ayurvedic solutions crafted for modern wellness and holistic living.
            GMP certified, lab-tested, and trusted by thousands across India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <Button as={Link} href="/shop" size="lg">
              Shop Now <ArrowRight size={18} />
            </Button>
            <Button as={Link} href="/shop" variant="outline" size="lg">
              Explore Products
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex items-center gap-6 mt-12 text-cream/50 text-xs"
          >
            <span>✓ 100% Natural</span>
            <span>✓ GMP Certified</span>
            <span>✓ Lab Tested</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:flex justify-center items-center"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[380px] h-[480px]"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-gold-500/20 via-transparent to-forest-600/20 blur-2xl" />
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden glass glow-gold">
              <Image
                src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80"
                alt="Premium Ayurvedic Product"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-12 top-12 glass-dark rounded-2xl p-4 w-44"
            >
              <p className="text-xs text-cream/60">Trusted by</p>
              <p className="text-2xl font-display text-gold-400">50,000+</p>
              <p className="text-xs text-cream/60">Happy Customers</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, -14, 0], x: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -right-10 bottom-16 glass-dark rounded-2xl p-4 w-40"
            >
              <p className="text-xs text-cream/60">Rated</p>
              <p className="text-2xl font-display text-gold-400">4.8 ★</p>
              <p className="text-xs text-cream/60">5,000+ Reviews</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-cream/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gold-400 to-transparent" />
      </motion.div>
    </section>
  );
}
