'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, ShoppingCart, Users, FileText, BarChart3, Leaf, ArrowLeft } from 'lucide-react';
import { cn } from '@/utils/cn';

const navItems = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Blogs', href: '/admin/blogs', icon: FileText },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 glass-dark border-r border-white/5 p-5">
      <Link href="/" className="flex items-center gap-2 mb-10 px-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-forest-600 flex items-center justify-center">
          <Leaf size={15} className="text-black" />
        </div>
        <span className="font-display text-base text-cream">Aarshadhaatu</span>
      </Link>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors',
                active ? 'bg-gold-500/15 text-gold-300' : 'text-cream/55 hover:text-cream hover:bg-white/5'
              )}
            >
              <item.icon size={16} /> {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/"
        className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-cream/40 hover:text-cream transition-colors border-t border-white/5 pt-5 mt-5"
      >
        <ArrowLeft size={15} /> Back to Store
      </Link>
    </aside>
  );
}
