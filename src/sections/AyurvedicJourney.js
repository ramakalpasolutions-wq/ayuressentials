'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Search, MessageCircle, Sparkles, HeartPulse, Sun } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const steps = [
  { icon: Search, title: 'Diagnosis', desc: 'Understanding your unique Prakriti (body constitution) and current imbalances through traditional assessment.' },
  { icon: MessageCircle, title: 'Consultation', desc: 'One-on-one guidance from certified Ayurvedic practitioners tailored to your specific health goals.' },
  { icon: Sparkles, title: 'Personalized Wellness', desc: 'A customized regimen of herbs, diet, and lifestyle practices designed exclusively for you.' },
  { icon: HeartPulse, title: 'Recovery', desc: 'Gradual restoration of balance through consistent, natural healing without harsh side effects.' },
  { icon: Sun, title: 'Healthy Lifestyle', desc: 'Sustained vitality through ongoing Ayurvedic practices integrated into your daily life.' },
];

export default function AyurvedicJourney() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.3'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={ref} className="relative section-pad galaxy-bg">
      <div className="max-w-5xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">The Path to Wellness</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 text-balance">
            Your Ayurvedic <span className="gradient-text">Journey</span>
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-white/10 sm:-translate-x-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-6 sm:left-1/2 top-0 w-px bg-gradient-to-b from-gold-400 to-forest-500 sm:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-0">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`relative sm:flex items-center sm:gap-12 ${i % 2 === 1 ? 'sm:flex-row-reverse' : ''} sm:py-10`}
              >
                <div className="absolute left-6 sm:left-1/2 top-0 sm:top-1/2 -translate-x-1/2 sm:-translate-y-1/2 z-10">
                  <Reveal direction="scale" delay={i * 0.05}>
                    <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center glow-gold">
                      <step.icon size={20} className="text-gold-400" />
                    </div>
                  </Reveal>
                </div>

                <div className="hidden sm:block sm:w-1/2" />

                <Reveal
                  direction={i % 2 === 0 ? 'right' : 'left'}
                  delay={0.1}
                  className="sm:w-1/2 pl-20 sm:pl-0"
                >
                  <div className={`glass rounded-2xl p-6 ${i % 2 === 1 ? 'sm:text-right' : ''}`}>
                    <span className="text-gold-400/60 text-xs font-mono">0{i + 1}</span>
                    <h3 className="font-display text-xl text-cream mt-1 mb-2">{step.title}</h3>
                    <p className="text-cream/55 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
