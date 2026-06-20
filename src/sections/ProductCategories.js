'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger';
import { categories } from '@/data/products';

export default function ProductCategories() {
  return (
    <section className="relative section-pad galaxy-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">Shop by Need</span>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 text-balance">
            Product <span className="gradient-text">Categories</span>
          </h2>
        </Reveal>

        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <StaggerItem key={cat.id} direction="scale">
              <Link href={`/shop?category=${cat.id}`} data-cursor-hover>
                <motion.div
                  whileHover={{ scale: 1.04, rotateX: 5 }}
                  className={`relative rounded-2xl p-6 glass bg-gradient-to-br ${cat.color} h-44 flex flex-col justify-between overflow-hidden group cursor-pointer`}
                >
                  <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/5 blur-2xl group-hover:bg-gold-500/10 transition-colors duration-500" />
                  <span className="text-4xl">{cat.icon}</span>
                  <div className="relative">
                    <h3 className="font-display text-lg text-cream group-hover:text-gold-300 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-cream/45 text-xs mt-1">{cat.count} Products</p>
                  </div>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
