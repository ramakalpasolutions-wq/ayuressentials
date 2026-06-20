'use client';

import { Leaf, ShieldCheck, FlaskConical, Stethoscope, Recycle, Award } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger';

const features = [
  { icon: Leaf, title: '100% Natural', desc: 'Pure, plant-based ingredients with no synthetic additives or fillers.' },
  { icon: Award, title: 'Ayurvedic Certified', desc: 'Formulated under traditional Ayurvedic principles by certified practitioners.' },
  { icon: ShieldCheck, title: 'GMP Certified', desc: 'Manufactured in GMP-compliant facilities meeting international standards.' },
  { icon: FlaskConical, title: 'Lab Tested', desc: 'Every batch rigorously tested for purity, potency, and safety.' },
  { icon: Stethoscope, title: 'Doctor Recommended', desc: 'Trusted and recommended by leading Ayurvedic physicians nationwide.' },
  { icon: Recycle, title: 'Sustainable Sourcing', desc: 'Ethically sourced herbs from sustainable farms across India.' },
];

export default function WhyAarshadhaatu() {
  return (
    <section className="relative section-pad galaxy-bg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">Our Promise</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 mb-4 text-balance">
            Why Choose <span className="gradient-text">Aarshadhaatu</span>
          </h2>
          <p className="text-cream/55 leading-relaxed">
            We blend the timeless wisdom of Ayurveda with rigorous modern science to bring you
            wellness solutions you can trust completely.
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <StaggerItem key={i} direction="up">
              <div
                data-cursor-hover
                className="group relative glass rounded-2xl p-7 h-full transition-all duration-400 hover:border-gold-500/30 hover:-translate-y-2"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-500/0 to-forest-600/0 group-hover:from-gold-500/5 group-hover:to-forest-600/5 transition-all duration-500" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500/20 to-forest-600/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon size={24} className="text-gold-400" />
                  </div>
                  <h3 className="font-display text-xl text-cream mb-2">{feature.title}</h3>
                  <p className="text-cream/55 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
