'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/cn';
import Badge from '@/components/ui/Badge';

export default function ProductCard({ product, onQuickView }) {
  const [wishlisted, setWishlisted] = useState(false);
  const { addItem } = useCart();

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="product-card group relative glass rounded-2xl overflow-hidden flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-black/30">
        <Link href={`/product/${product.slug}`} data-cursor-hover>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </Link>

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.badge && <Badge variant="gold">{product.badge}</Badge>}
          {product.discount > 0 && <Badge variant="green">{product.discount}% OFF</Badge>}
        </div>

        <button
          data-cursor-hover
          onClick={() => setWishlisted((v) => !v)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full glass-dark flex items-center justify-center transition-colors"
        >
          <Heart
            size={16}
            className={wishlisted ? 'fill-rose-500 text-rose-500' : 'text-cream/80'}
          />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            data-cursor-hover
            onClick={() => addItem(product)}
            className="flex-1 bg-gold-500 text-black text-xs font-semibold rounded-full py-2.5 flex items-center justify-center gap-1.5 hover:bg-gold-400 transition-colors"
          >
            <ShoppingBag size={14} /> Add to Cart
          </button>
          <button
            data-cursor-hover
            onClick={() => onQuickView?.(product)}
            className="w-10 h-10 rounded-full glass-dark flex items-center justify-center hover:border-gold-500/40 transition-colors"
          >
            <Eye size={15} className="text-cream" />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1 mb-1.5">
          <Star size={12} className="fill-gold-400 text-gold-400" />
          <span className="text-xs text-cream/70">{product.rating}</span>
          <span className="text-xs text-cream/40">({product.reviewCount})</span>
        </div>
        <Link href={`/product/${product.slug}`} data-cursor-hover>
          <h3 className="font-display text-base text-cream mb-1.5 hover:text-gold-400 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-cream/50 line-clamp-2 mb-3 flex-1">
          {product.benefits?.[0]}
        </p>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-semibold text-gold-400">{formatCurrency(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-cream/40 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
