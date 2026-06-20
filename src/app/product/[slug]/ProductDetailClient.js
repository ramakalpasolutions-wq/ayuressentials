'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Minus, Plus, ShoppingBag, Heart, Truck, ShieldCheck, RotateCcw, ChevronRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/cn';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Reveal from '@/components/ui/Reveal';
import ProductCard from '@/components/product/ProductCard';
import GalaxyBackground from '@/components/common/GalaxyBackground';
import { cn } from '@/utils/cn';

const tabs = ['Description', 'Ingredients', 'Usage', 'Reviews'];

export default function ProductDetailClient({ product, related }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const [wishlisted, setWishlisted] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const { addItem } = useCart();

  return (
    <div className="relative pt-32 pb-20 galaxy-bg min-h-screen">
      <GalaxyBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center gap-2 text-xs text-cream/40 mb-8">
          <Link href="/" className="hover:text-gold-400">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-gold-400">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-cream/60">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <Reveal direction="left">
            <div className="space-y-4">
              <div
                className="relative aspect-square rounded-3xl overflow-hidden glass cursor-zoom-in"
                onMouseEnter={() => setZoomed(true)}
                onMouseLeave={() => setZoomed(false)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  e.currentTarget.style.setProperty('--zoom-x', `${x}%`);
                  e.currentTarget.style.setProperty('--zoom-y', `${y}%`);
                }}
              >
                <Image
                  src={product.images?.[activeImage] || product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300"
                  style={
                    zoomed
                      ? { transform: 'scale(1.8)', transformOrigin: 'var(--zoom-x) var(--zoom-y)' }
                      : {}
                  }
                  priority
                />
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="gold">{product.badge}</Badge>
                  </div>
                )}
              </div>
              {product.images?.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        'relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-colors',
                        activeImage === i ? 'border-gold-400' : 'border-transparent'
                      )}
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          {/* Product Info */}
          <Reveal direction="right">
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} className={i < Math.round(product.rating) ? 'fill-gold-400 text-gold-400' : 'text-cream/20'} />
              ))}
              <span className="text-cream/50 text-sm ml-2">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl text-cream mb-4">{product.name}</h1>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-display text-gold-400">{formatCurrency(product.price)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-cream/40 line-through text-lg">{formatCurrency(product.originalPrice)}</span>
                  <Badge variant="green">{product.discount}% OFF</Badge>
                </>
              )}
            </div>

            <p className="text-cream/60 leading-relaxed mb-6">{product.description}</p>

            <ul className="space-y-2 mb-8">
              {product.benefits?.map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-cream/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" /> {b}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center glass rounded-full">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center hover:text-gold-400"
                >
                  <Minus size={15} />
                </button>
                <span className="w-10 text-center text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-11 flex items-center justify-center hover:text-gold-400"
                >
                  <Plus size={15} />
                </button>
              </div>
              <Button onClick={() => addItem(product, quantity)} size="lg" className="flex-1">
                <ShoppingBag size={17} /> Add to Cart
              </Button>
              <button
                onClick={() => setWishlisted((v) => !v)}
                className="w-12 h-12 rounded-full glass flex items-center justify-center flex-shrink-0"
              >
                <Heart size={18} className={wishlisted ? 'fill-rose-500 text-rose-500' : 'text-cream/70'} />
              </button>
            </div>

            <Button as={Link} href="/checkout" variant="secondary" size="lg" className="w-full mb-8">
              Buy Now
            </Button>

            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/10">
              <div className="flex flex-col items-center text-center gap-1.5">
                <Truck size={18} className="text-gold-400" />
                <span className="text-xs text-cream/50">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <ShieldCheck size={18} className="text-gold-400" />
                <span className="text-xs text-cream/50">Lab Tested</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <RotateCcw size={18} className="text-gold-400" />
                <span className="text-xs text-cream/50">Easy Returns</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Tabs */}
        <Reveal className="mb-20">
          <div className="flex gap-2 border-b border-white/10 mb-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-5 py-3 text-sm whitespace-nowrap border-b-2 transition-colors',
                  activeTab === tab ? 'border-gold-400 text-gold-400' : 'border-transparent text-cream/50 hover:text-cream'
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="glass rounded-2xl p-8">
            {activeTab === 'Description' && (
              <p className="text-cream/65 leading-relaxed">{product.description}</p>
            )}
            {activeTab === 'Ingredients' && (
              <ul className="grid sm:grid-cols-2 gap-3">
                {product.ingredients?.map((ing, i) => (
                  <li key={i} className="flex items-center gap-2 text-cream/65 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest-400" /> {ing}
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 'Usage' && <p className="text-cream/65 leading-relaxed">{product.usage}</p>}
            {activeTab === 'Reviews' && (
              <div className="text-center py-10 text-cream/40">
                {product.reviewCount} customer reviews · {product.rating} average rating
              </div>
            )}
          </div>
        </Reveal>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <Reveal className="mb-8">
              <h2 className="font-display text-3xl text-cream">
                You May Also <span className="gradient-text">Like</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <Reveal key={p.id}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
