'use client';

import Reveal from '@/components/ui/Reveal';
import Counter from '@/components/ui/Counter';

const stats = [
  { value: 50000, suffix: '+', label: 'Happy Customers' },
  { value: 120, suffix: '+', label: 'Premium Products' },
  { value: 75000, suffix: '+', label: 'Orders Delivered' },
  { value: 15, suffix: '+', label: 'Years of Experience' },
];

export default function StatsSection() {
  return (
    <section className="relative py-16 lg:py-20 galaxy-bg border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <Reveal key={i} delay={i * 0.1} direction="up" className="text-center">
            <p className="font-display text-4xl sm:text-5xl gradient-text mb-2">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="text-cream/55 text-sm tracking-wide">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
