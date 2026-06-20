'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/cn';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import GalaxyBackground from '@/components/common/GalaxyBackground';

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'WELLNESS10') {
      setDiscount(subtotal * 0.1);
      toast.success('Coupon applied! 10% off');
    } else {
      toast.error('Invalid coupon code');
    }
  };

  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal - discount + shipping;

  return (
    <div className="relative pt-32 pb-20 galaxy-bg min-h-screen">
      <GalaxyBackground />
      <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-8">
        <Reveal className="mb-10">
          <h1 className="font-display text-4xl sm:text-5xl text-cream">
            Your <span className="gradient-text">Cart</span>
          </h1>
        </Reveal>

        {items.length === 0 ? (
          <Reveal className="text-center py-24">
            <ShoppingBag size={56} className="text-cream/15 mx-auto mb-6" />
            <p className="text-cream/50 mb-6">Your cart is currently empty.</p>
            <Button as={Link} href="/shop" size="lg">
              Start Shopping <ArrowRight size={16} />
            </Button>
          </Reveal>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="glass rounded-2xl p-4 sm:p-5 flex gap-4"
                  >
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-black/30">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${item.slug}`}>
                          <h3 className="text-cream font-medium hover:text-gold-400 transition-colors line-clamp-1">
                            {item.name}
                          </h3>
                        </Link>
                        <p className="text-gold-400 text-sm mt-1">{formatCurrency(item.price)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center glass rounded-full">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-9 h-9 flex items-center justify-center hover:text-gold-400"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-9 h-9 flex items-center justify-center hover:text-gold-400"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <span className="text-cream font-medium w-20 text-right hidden sm:block">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-cream/40 hover:text-rose-400 transition-colors"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div>
              <Reveal direction="left" className="glass rounded-2xl p-6 sticky top-28">
                <h3 className="font-display text-xl text-cream mb-5">Order Summary</h3>

                <div className="flex gap-2 mb-5">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/40" />
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Coupon code"
                      className="input-dark w-full rounded-full pl-9 pr-3 py-2.5 text-sm"
                    />
                  </div>
                  <Button onClick={applyCoupon} size="sm" variant="outline">
                    Apply
                  </Button>
                </div>
                <p className="text-cream/30 text-xs mb-5">Try "WELLNESS10" for 10% off</p>

                <div className="space-y-3 pb-5 border-b border-white/10 text-sm">
                  <div className="flex justify-between text-cream/60">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-forest-400">
                      <span>Discount</span>
                      <span>-{formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-cream/60">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline py-5">
                  <span className="text-cream font-medium">Total</span>
                  <span className="text-2xl font-display text-gold-400">{formatCurrency(total)}</span>
                </div>

                <Button as={Link} href="/checkout" size="lg" className="w-full">
                  Proceed to Checkout <ArrowRight size={16} />
                </Button>
              </Reveal>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
