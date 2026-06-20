'use client';

import { useState } from 'react';
import { Search, Mail, Phone } from 'lucide-react';
import { formatCurrency, formatDate } from '@/utils/cn';

const mockCustomers = [
  { id: 1, name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 98765 11111', orders: 12, spent: 18540, joined: '2025-01-15' },
  { id: 2, name: 'Rajesh Kumar', email: 'rajesh@email.com', phone: '+91 98765 22222', orders: 8, spent: 14230, joined: '2025-02-20' },
  { id: 3, name: 'Ananya Patel', email: 'ananya@email.com', phone: '+91 98765 33333', orders: 15, spent: 22100, joined: '2024-11-08' },
  { id: 4, name: 'Vikram Singh', email: 'vikram@email.com', phone: '+91 98765 44444', orders: 5, spent: 6890, joined: '2025-04-12' },
  { id: 5, name: 'Sneha Iyer', email: 'sneha@email.com', phone: '+91 98765 55555', orders: 9, spent: 11200, joined: '2025-03-03' },
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState('');

  const filtered = mockCustomers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-cream">Customers</h1>
        <p className="text-cream/40 text-sm mt-1">Manage your customer relationships.</p>
      </div>

      <div className="relative w-full sm:w-80 mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customers..."
          className="input-dark w-full rounded-full pl-10 pr-4 py-2.5 text-sm"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((customer) => (
          <div key={customer.id} className="glass rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-500 to-forest-600 flex items-center justify-center font-semibold text-black flex-shrink-0">
                {customer.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className="min-w-0">
                <p className="text-cream text-sm font-medium line-clamp-1">{customer.name}</p>
                <p className="text-cream/40 text-xs">Joined {formatDate(customer.joined)}</p>
              </div>
            </div>
            <div className="space-y-1.5 mb-4 text-xs text-cream/50">
              <div className="flex items-center gap-2">
                <Mail size={12} /> {customer.email}
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} /> {customer.phone}
              </div>
            </div>
            <div className="flex justify-between pt-4 border-t border-white/10 text-sm">
              <div>
                <p className="text-cream/40 text-xs">Orders</p>
                <p className="text-cream font-medium">{customer.orders}</p>
              </div>
              <div className="text-right">
                <p className="text-cream/40 text-xs">Total Spent</p>
                <p className="text-gold-400 font-medium">{formatCurrency(customer.spent)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
