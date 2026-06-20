'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger';
import ProductCard from '@/components/product/ProductCard';
import QuickViewModal from '@/components/product/QuickViewModal';
import GalaxyBackground from '@/components/common/GalaxyBackground';
import { products, categories } from '@/data/products';
import { cn } from '@/utils/cn';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export default function ShopClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [search, setSearch] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(2500);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tags?.some((t) => t.includes(q))
      );
    }
    result = result.filter((p) => p.price <= priceRange);

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return result;
  }, [activeCategory, search, sortBy, priceRange]);

  return (
    <div className="relative pt-32 pb-20 galaxy-bg min-h-screen">
      <GalaxyBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="mb-10">
          <span className="text-gold-400 text-xs tracking-[0.3em] uppercase">All Products</span>
          <h1 className="font-display text-4xl sm:text-5xl text-cream mt-3">
            Shop Our <span className="gradient-text">Collection</span>
          </h1>
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="lg:hidden mb-4">
              <button
                onClick={() => setFiltersOpen(true)}
                className="flex items-center gap-2 glass rounded-full px-5 py-2.5 text-sm"
              >
                <SlidersHorizontal size={15} /> Filters
              </button>
            </div>

            <div className="hidden lg:block sticky top-28 space-y-8">
              <FilterContent
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
              />
            </div>

            <AnimatePresence>
              {filtersOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setFiltersOpen(false)}
                    className="fixed inset-0 bg-black/70 z-[60] lg:hidden"
                  />
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%' }}
                    className="fixed left-0 top-0 bottom-0 w-72 glass-dark z-[70] p-6 overflow-y-auto lg:hidden"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-display text-lg">Filters</h3>
                      <button onClick={() => setFiltersOpen(false)}>
                        <X size={20} />
                      </button>
                    </div>
                    <FilterContent
                      activeCategory={activeCategory}
                      setActiveCategory={setActiveCategory}
                      priceRange={priceRange}
                      setPriceRange={setPriceRange}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8">
              <div className="relative w-full sm:w-72">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="input-dark w-full rounded-full pl-10 pr-4 py-2.5 text-sm"
                />
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-cream/40 text-xs">{filtered.length} products</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-dark rounded-full px-4 py-2 text-sm"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-black">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20 text-cream/40">No products found matching your filters.</div>
            ) : (
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard product={product} onQuickView={setQuickViewProduct} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}

function FilterContent({ activeCategory, setActiveCategory, priceRange, setPriceRange }) {
  return (
    <>
      <div>
        <h4 className="font-display text-sm text-cream uppercase tracking-wider mb-4">Categories</h4>
        <div className="space-y-1">
          <button
            onClick={() => setActiveCategory('all')}
            className={cn(
              'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
              activeCategory === 'all' ? 'bg-gold-500/15 text-gold-300' : 'text-cream/60 hover:text-cream'
            )}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between',
                activeCategory === cat.id ? 'bg-gold-500/15 text-gold-300' : 'text-cream/60 hover:text-cream'
              )}
            >
              <span>{cat.name}</span>
              <span className="text-xs opacity-50">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-display text-sm text-cream uppercase tracking-wider mb-4">Max Price</h4>
        <input
          type="range"
          min="200"
          max="2500"
          step="50"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-gold-500"
        />
        <div className="flex justify-between text-xs text-cream/40 mt-2">
          <span>₹200</span>
          <span className="text-gold-400">₹{priceRange}</span>
        </div>
      </div>
    </>
  );
}
