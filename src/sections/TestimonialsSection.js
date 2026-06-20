'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { testimonials } from '@/data/products';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[index];

  return (
    <section className="relative section-pad galaxy-bg overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center mb-14">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">Customer Love</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 text-balance">
            What Our <span className="gradient-text">Customers Say</span>
          </h2>
        </Reveal>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-3xl p-8 sm:p-12 text-center relative"
            >
              <Quote className="absolute top-6 left-6 text-gold-500/15" size={48} />
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className={i < t.rating ? 'fill-gold-400 text-gold-400' : 'text-cream/20'} />
                ))}
              </div>
              <p className="text-cream/80 text-lg sm:text-xl leading-relaxed font-accent italic mb-8 text-balance">
                "{t.review}"
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-forest-600 flex items-center justify-center font-semibold text-black">
                  {t.avatar}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <p className="text-cream font-medium text-sm">{t.name}</p>
                    {t.verified && <CheckCircle2 size={13} className="text-forest-400" />}
                  </div>
                  <p className="text-cream/45 text-xs">{t.location}</p>
                </div>
              </div>
              <p className="text-gold-400/70 text-xs mt-4 tracking-wide">Verified Purchase · {t.product}</p>
            </motion.div>
          </AnimatePresence>

          <button
            data-cursor-hover
            onClick={prev}
            className="absolute -left-3 sm:-left-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-dark flex items-center justify-center hover:border-gold-500/40 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            data-cursor-hover
            onClick={next}
            className="absolute -right-3 sm:-right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-dark flex items-center justify-center hover:border-gold-500/40 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-gold-400' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
