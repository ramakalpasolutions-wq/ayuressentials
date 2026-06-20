'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/cn';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export default function QuickViewModal({ product, onClose }) {
  const { addItem } = useCart();

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 max-w-3xl w-full max-h-[85vh] overflow-y-auto glass-dark rounded-3xl z-[90] p-6 sm:p-8"
          >
            <button
              data-cursor-hover
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full glass flex items-center justify-center hover:border-gold-500/40 z-10"
            >
              <X size={18} />
            </button>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/30">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </div>

              <div className="flex flex-col">
                <div className="flex gap-2 mb-3">
                  {product.badge && <Badge variant="gold">{product.badge}</Badge>}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-cream mb-2">{product.name}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.round(product.rating) ? 'fill-gold-400 text-gold-400' : 'text-cream/20'}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-cream/50">({product.reviewCount} reviews)</span>
                </div>

                <p className="text-cream/60 text-sm leading-relaxed mb-5">{product.description}</p>

                <ul className="space-y-2 mb-6">
                  {product.benefits?.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-cream/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400" /> {b}
                    </li>
                  ))}
                </ul>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-display text-gold-400">{formatCurrency(product.price)}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-cream/40 line-through text-lg">
                      {formatCurrency(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="flex gap-3 mt-auto">
                  <Button onClick={() => { addItem(product); onClose(); }} className="flex-1" size="lg">
                    <ShoppingBag size={17} /> Add to Cart
                  </Button>
                  <Button as={Link} href={`/product/${product.slug}`} variant="outline" size="lg">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
