'use client';

import { useState } from 'react';
import Image from 'next/image';
import { User, Package, Heart, MapPin, Stethoscope, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { formatCurrency, formatDate, cn } from '@/utils/cn';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import GalaxyBackground from '@/components/common/GalaxyBackground';
import { products } from '@/data/products';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'consultations', label: 'Consultation History', icon: Stethoscope },
];

const mockOrders = [
  { id: 'ORD-7821', date: '2026-06-10', status: 'Delivered', total: 1548, items: [products[0], products[3]] },
  { id: 'ORD-7654', date: '2026-05-22', status: 'Shipped', total: 1899, items: [products[5]] },
  { id: 'ORD-7402', date: '2026-04-30', status: 'Delivered', total: 699, items: [products[6]] },
];

const statusColors = {
  Delivered: 'text-forest-400',
  Shipped: 'text-gold-400',
  Processing: 'text-cream/50',
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const { user, logout } = useAuth();

  return (
    <div className="relative pt-32 pb-20 galaxy-bg min-h-screen">
      <GalaxyBackground />
      <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-8">
        <Reveal className="mb-10">
          <h1 className="font-display text-4xl sm:text-5xl text-cream">
            My <span className="gradient-text">Account</span>
          </h1>
        </Reveal>

        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="glass rounded-2xl p-3 sticky top-28">
              <div className="flex items-center gap-3 p-3 mb-2 border-b border-white/10 pb-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-500 to-forest-600 flex items-center justify-center font-semibold text-black">
                  {(user?.name || 'W S').split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm text-cream">{user?.name || 'Wellness Seeker'}</p>
                  <p className="text-xs text-cream/40">{user?.email || 'guest@aarshadhaatu.com'}</p>
                </div>
              </div>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors',
                    activeTab === tab.id ? 'bg-gold-500/15 text-gold-300' : 'text-cream/60 hover:text-cream hover:bg-white/5'
                  )}
                >
                  <tab.icon size={16} /> {tab.label}
                </button>
              ))}
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-rose-400/80 hover:bg-rose-500/5 transition-colors mt-2"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </aside>

          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <Reveal className="glass rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-xl text-cream mb-6">Profile Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name" value={user?.name || 'Wellness Seeker'} />
                  <Field label="Email" value={user?.email || 'guest@aarshadhaatu.com'} />
                  <Field label="Phone" value="+91 98765 43210" />
                  <Field label="Member Since" value="January 2025" />
                </div>
                <Button className="mt-6" size="md">Edit Profile</Button>
              </Reveal>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <Reveal key={order.id} className="glass rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-white/10">
                      <div>
                        <p className="text-cream font-medium text-sm">{order.id}</p>
                        <p className="text-cream/40 text-xs">{formatDate(order.date)}</p>
                      </div>
                      <span className={cn('text-sm font-medium', statusColors[order.status])}>{order.status}</span>
                      <span className="text-gold-400 font-medium">{formatCurrency(order.total)}</span>
                    </div>
                    <div className="flex gap-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="relative w-14 h-14 rounded-lg overflow-hidden bg-black/30">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <Reveal className="glass rounded-2xl p-10 text-center text-cream/40">
                <Heart size={36} className="mx-auto mb-4 text-cream/15" />
                Your wishlist is empty. Browse products and tap the heart icon to save them here.
              </Reveal>
            )}

            {activeTab === 'addresses' && (
              <Reveal className="glass rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-xl text-cream">Saved Addresses</h3>
                  <Button size="sm" variant="outline">Add New</Button>
                </div>
                <div className="glass rounded-xl p-5 border border-gold-500/20">
                  <p className="text-cream text-sm font-medium mb-1">Home</p>
                  <p className="text-cream/50 text-sm">
                    123 Wellness Avenue, Banjara Hills, Hyderabad, Telangana - 500034
                  </p>
                </div>
              </Reveal>
            )}

            {activeTab === 'consultations' && (
              <Reveal className="glass rounded-2xl p-10 text-center text-cream/40">
                <Stethoscope size={36} className="mx-auto mb-4 text-cream/15" />
                No consultation history yet. Book a session with our Ayurvedic experts to get started.
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <label className="text-xs text-cream/40 mb-1.5 block">{label}</label>
      <div className="input-dark rounded-xl px-4 py-3 text-sm text-cream/80">{value}</div>
    </div>
  );
}
