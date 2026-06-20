'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import ProductCard from '@/components/product/ProductCard';
import Button from '@/components/ui/Button';
import QuickViewModal from '@/components/product/QuickViewModal';
import { products } from '@/data/products';

export default function FeaturedProducts() {
  const scrollRef = useRef(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="relative section-pad galaxy-bg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">Curated Selection</span>
            <h2 className="font-display text-4xl sm:text-5xl text-cream mt-3 text-balance">
              Featured <span className="gradient-text">Products</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              data-cursor-hover
              onClick={() => scroll(-1)}
              className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-gold-500/40 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              data-cursor-hover
              onClick={() => scroll(1)}
              className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-gold-500/40 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
            <Button as={Link} href="/shop" variant="ghost" size="sm" className="ml-2 hidden sm:flex">
              View All <ArrowRight size={15} />
            </Button>
          </div>
        </Reveal>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none' }}
        >
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.05} className="min-w-[280px] sm:min-w-[300px] snap-start">
              <ProductCard product={product} onQuickView={setQuickViewProduct} />
            </Reveal>
          ))}
        </div>

        <div className="flex justify-center mt-8 sm:hidden">
          <Button as={Link} href="/shop" variant="outline" size="md">
            View All Products <ArrowRight size={15} />
          </Button>
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </section>
  );
}
