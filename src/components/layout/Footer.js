'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'Immunity', href: '/shop?category=immunity' },
    { label: 'Digestive Care', href: '/shop?category=digestive' },
    { label: 'Hair Care', href: '/shop?category=hair' },
    { label: 'Skin Care', href: '/shop?category=skin' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Process', href: '/process' },
    { label: 'Wellness Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  Support: [
    { label: 'FAQs', href: '/faq' },
    { label: 'Shipping Policy', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'Track Order', href: '/track' },
  ],
};

// Routes where footer should be hidden
const HIDDEN_ROUTES = ['/admin', '/login', '/register', '/forgot-password'];

export default function Footer() {
  const pathname = usePathname();

  // Hide footer on admin, login, register pages
  const shouldHide = HIDDEN_ROUTES.some((route) =>
    route === '/admin' ? pathname?.startsWith('/admin') : pathname === route
  );

  if (shouldHide) {
    return null;
  }

  return (
    <footer className="relative galaxy-bg border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-forest-600 flex items-center justify-center">
                <Leaf size={18} className="text-black" />
              </div>
              <span className="font-display text-xl text-cream">
                Aarsha<span className="gradient-text">dhaatu</span>
              </span>
            </Link>
            <p className="text-cream/60 text-sm leading-relaxed max-w-sm mb-5">
              Ancient Wisdom. Modern Wellness. Premium Ayurvedic solutions crafted with GMP-certified
              precision and lab-tested purity for your holistic wellbeing.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  data-cursor-hover
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-cream/70 hover:text-gold-400 hover:border-gold-500/30 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-cream font-display text-sm tracking-wider uppercase mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-cream/55 text-sm hover:text-gold-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-cream font-display text-sm tracking-wider uppercase mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-cream/55">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold-400" />
                <span>Hyderabad, Telangana, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="flex-shrink-0 text-gold-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="flex-shrink-0 text-gold-400" />
                <span>hello@aarshadhaatu.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} Aarshadhaatu Ayurveda Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}