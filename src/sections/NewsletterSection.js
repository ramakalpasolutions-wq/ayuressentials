'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Reveal from '@/components/ui/Reveal';
import GalaxyBackground from '@/components/common/GalaxyBackground';
import Button from '@/components/ui/Button';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      toast.error('Please enter a valid email');
      return;
    }
    setSubmitted(true);
    toast.success('Welcome to the Aarshadhaatu family!');
    setEmail('');
  };

  return (
    <section className="relative section-pad galaxy-bg overflow-hidden">
      <GalaxyBackground />
      <div className="relative z-10 max-w-3xl mx-auto px-5 lg:px-8 text-center">
        <Reveal direction="scale">
          <div className="w-16 h-16 rounded-2xl glass-gold flex items-center justify-center mx-auto mb-6 glow-gold">
            <Mail size={26} className="text-gold-400" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-cream mb-4 text-balance">
            Join Our <span className="gradient-text">Wellness Circle</span>
          </h2>
          <p className="text-cream/55 mb-10 max-w-lg mx-auto leading-relaxed">
            Get exclusive access to Ayurvedic wisdom, early product launches, and special offers
            delivered straight to your inbox.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-2 text-forest-400"
            >
              <CheckCircle2 size={20} /> Thank you for subscribing!
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="input-dark flex-1 rounded-full px-6 py-3.5 text-sm"
                required
              />
              <Button type="submit" size="md" className="whitespace-nowrap">
                Subscribe <Send size={15} />
              </Button>
            </form>
          )}
          <p className="text-cream/30 text-xs mt-5">No spam. Unsubscribe anytime.</p>
        </Reveal>
      </div>
    </section>
  );
}
