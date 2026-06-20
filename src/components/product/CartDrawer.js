'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/cn';
import Button from '@/components/ui/Button';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] glass-dark z-[70] flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <h3 className="font-display text-lg text-cream flex items-center gap-2">
                <ShoppingBag size={18} className="text-gold-400" /> Your Cart
              </h3>
              <button data-cursor-hover onClick={() => setIsOpen(false)} className="text-cream/70 hover:text-gold-400">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-3">
                  <ShoppingBag size={40} className="text-cream/20" />
                  <p className="text-cream/50 text-sm">Your cart is empty</p>
                  <Button size="sm" onClick={() => setIsOpen(false)} as={Link} href="/shop">
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-3 glass rounded-xl p-3"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-black/30">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm text-cream line-clamp-1">{item.name}</h4>
                        <p className="text-gold-400 text-sm font-medium mt-0.5">
                          {formatCurrency(item.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            data-cursor-hover
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full glass flex items-center justify-center hover:border-gold-500/40"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="text-xs w-5 text-center">{item.quantity}</span>
                          <button
                            data-cursor-hover
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full glass flex items-center justify-center hover:border-gold-500/40"
                          >
                            <Plus size={11} />
                          </button>
                          <button
                            data-cursor-hover
                            onClick={() => removeItem(item.id)}
                            className="ml-auto text-cream/40 hover:text-rose-400"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-cream/60">Subtotal</span>
                  <span className="text-lg font-semibold text-gold-400">{formatCurrency(subtotal)}</span>
                </div>
                <Button
                  as={Link}
                  href="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="w-full"
                  size="lg"
                >
                  Checkout
                </Button>
                <Button
                  as={Link}
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  variant="outline"
                  className="w-full"
                  size="md"
                >
                  View Cart
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
