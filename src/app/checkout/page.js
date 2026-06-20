'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, Check, ShieldCheck, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';
import { formatCurrency, cn } from '@/utils/cn';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import GalaxyBackground from '@/components/common/GalaxyBackground';

const steps = ['Address', 'Payment', 'Review'];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [address, setAddress] = useState({
    name: '', phone: '', line1: '', city: '', state: '', pincode: '',
  });
  const [processing, setProcessing] = useState(false);

  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.name || !address.phone || !address.line1 || !address.pincode) {
      toast.error('Please fill all required fields');
      return;
    }
    setStep(1);
  };

  const handlePlaceOrder = async () => {
    setProcessing(true);
    // Razorpay Integration Ready:
    // 1. Call /api/checkout/create-order to create a Razorpay order server-side
    // 2. Open Razorpay checkout modal with the returned order_id
    // 3. On success callback, verify payment signature via /api/checkout/verify
    // 4. Persist order to MongoDB and clear cart
    await new Promise((res) => setTimeout(res, 1800));
    setProcessing(false);
    clearCart();
    toast.success('Order placed successfully!');
    router.push('/dashboard');
  };

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-20 text-center galaxy-bg min-h-screen">
        <p className="text-cream/50">Your cart is empty. Add items before checking out.</p>
        <Button as="a" href="/shop" className="mt-6 inline-flex">Shop Now</Button>
      </div>
    );
  }

  return (
    <div className="relative pt-32 pb-20 galaxy-bg min-h-screen">
      <GalaxyBackground />
      <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-8">
        <Reveal className="mb-10">
          <h1 className="font-display text-4xl sm:text-5xl text-cream">
            <span className="gradient-text">Checkout</span>
          </h1>
        </Reveal>

        {/* Stepper */}
        <div className="flex items-center gap-3 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-3 flex-1">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border',
                    step >= i ? 'bg-gold-500 border-gold-500 text-black' : 'border-white/20 text-cream/40'
                  )}
                >
                  {step > i ? <Check size={14} /> : i + 1}
                </div>
                <span className={cn('text-sm hidden sm:block', step >= i ? 'text-cream' : 'text-cream/40')}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className={cn('h-px flex-1', step > i ? 'bg-gold-500' : 'bg-white/10')} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            {step === 0 && (
              <Reveal className="glass rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-xl text-cream mb-6 flex items-center gap-2">
                  <MapPin size={18} className="text-gold-400" /> Shipping Address
                </h3>
                <form onSubmit={handleAddressSubmit} className="grid sm:grid-cols-2 gap-4">
                  <input
                    placeholder="Full Name *"
                    value={address.name}
                    onChange={(e) => setAddress({ ...address, name: e.target.value })}
                    className="input-dark rounded-xl px-4 py-3 text-sm sm:col-span-2"
                  />
                  <input
                    placeholder="Phone Number *"
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className="input-dark rounded-xl px-4 py-3 text-sm"
                  />
                  <input
                    placeholder="Pincode *"
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                    className="input-dark rounded-xl px-4 py-3 text-sm"
                  />
                  <input
                    placeholder="Address Line *"
                    value={address.line1}
                    onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                    className="input-dark rounded-xl px-4 py-3 text-sm sm:col-span-2"
                  />
                  <input
                    placeholder="City"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="input-dark rounded-xl px-4 py-3 text-sm"
                  />
                  <input
                    placeholder="State"
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="input-dark rounded-xl px-4 py-3 text-sm"
                  />
                  <Button type="submit" size="lg" className="sm:col-span-2 mt-2">
                    Continue to Payment
                  </Button>
                </form>
              </Reveal>
            )}

            {step === 1 && (
              <Reveal className="glass rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-xl text-cream mb-6 flex items-center gap-2">
                  <CreditCard size={18} className="text-gold-400" /> Payment Method
                </h3>
                <div className="space-y-3 mb-6">
                  {[
                    { id: 'razorpay', label: 'Razorpay (Cards, UPI, Netbanking, Wallets)' },
                    { id: 'cod', label: 'Cash on Delivery' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={cn(
                        'w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3',
                        paymentMethod === method.id
                          ? 'border-gold-500/50 bg-gold-500/5'
                          : 'border-white/10 hover:border-white/20'
                      )}
                    >
                      <div
                        className={cn(
                          'w-4 h-4 rounded-full border flex-shrink-0',
                          paymentMethod === method.id ? 'border-gold-400 bg-gold-400' : 'border-white/30'
                        )}
                      />
                      <span className="text-sm text-cream/80">{method.label}</span>
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(0)} size="lg">
                    Back
                  </Button>
                  <Button onClick={() => setStep(2)} size="lg" className="flex-1">
                    Review Order
                  </Button>
                </div>
              </Reveal>
            )}

            {step === 2 && (
              <Reveal className="glass rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-xl text-cream mb-6">Review Your Order</h3>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-black/30">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-cream line-clamp-1">{item.name}</p>
                        <p className="text-xs text-cream/40">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm text-gold-400">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4 mb-6 text-sm text-cream/60 space-y-2">
                  <p>{address.name} · {address.phone}</p>
                  <p>{address.line1}, {address.city}, {address.state} - {address.pincode}</p>
                  <p className="text-gold-400/80">Payment: {paymentMethod === 'razorpay' ? 'Razorpay' : 'Cash on Delivery'}</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)} size="lg">
                    Back
                  </Button>
                  <Button onClick={handlePlaceOrder} size="lg" className="flex-1" disabled={processing}>
                    {processing ? 'Processing...' : `Place Order · ${formatCurrency(total)}`}
                  </Button>
                </div>
              </Reveal>
            )}
          </div>

          <div>
            <Reveal direction="left" className="glass rounded-2xl p-6 sticky top-28">
              <h3 className="font-display text-lg text-cream mb-5">Order Summary</h3>
              <div className="space-y-3 pb-5 border-b border-white/10 text-sm">
                <div className="flex justify-between text-cream/60">
                  <span>Subtotal ({items.length} items)</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-cream/60">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline py-5">
                <span className="text-cream font-medium">Total</span>
                <span className="text-2xl font-display text-gold-400">{formatCurrency(total)}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-cream/40 mb-2">
                <ShieldCheck size={14} className="text-forest-400" /> Secure checkout via Razorpay
              </div>
              <div className="flex items-center gap-2 text-xs text-cream/40">
                <Truck size={14} className="text-forest-400" /> Free shipping over ₹999
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
