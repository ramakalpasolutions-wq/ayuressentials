'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, User, Menu, X, Leaf } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Immunity', href: '/shop?category=immunity' },
  { label: 'Hair Care', href: '/shop?category=hair' },
  { label: 'Skin Care', href: '/shop?category=skin' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
];

// Routes where navbar should be hidden
const HIDDEN_ROUTES = ['/admin', '/login', '/register', '/forgot-password'];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide navbar on admin, login, register pages
  const shouldHide = HIDDEN_ROUTES.some((route) =>
    route === '/admin' ? pathname?.startsWith('/admin') : pathname === route
  );

  if (shouldHide) {
    return null;
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled ? 'glass-dark py-3 shadow-lg shadow-black/30' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">
        <Link href="/" data-cursor-hover className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-forest-600 flex items-center justify-center"
          >
            <Leaf size={18} className="text-black" />
          </motion.div>
          <span className="font-display text-xl tracking-wide text-cream">
            Aarsha<span className="gradient-text">dhaatu</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-cursor-hover
              className="relative text-sm text-cream/80 hover:text-gold-400 transition-colors group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 lg:gap-4">
          <button data-cursor-hover className="hidden sm:flex text-cream/80 hover:text-gold-400 transition-colors">
            <Search size={20} />
          </button>
          <Link href="/dashboard" data-cursor-hover className="hidden sm:flex text-cream/80 hover:text-gold-400 transition-colors">
            <User size={20} />
          </Link>
          <button
            data-cursor-hover
            onClick={() => setIsOpen(true)}
            className="relative text-cream/80 hover:text-gold-400 transition-colors"
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <motion.span
                key={itemCount}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold-500 text-black text-[10px] font-bold flex items-center justify-center"
              >
                {itemCount}
              </motion.span>
            )}
          </button>
          <button
            data-cursor-hover
            className="lg:hidden text-cream"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-dark mt-4 mx-5 rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col p-5 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-cream/90 hover:text-gold-400 transition-colors py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}