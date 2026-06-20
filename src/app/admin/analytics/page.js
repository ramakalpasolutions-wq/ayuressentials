'use client';

import { motion } from 'framer-motion';
import { formatCurrency } from '@/utils/cn';

const monthlyRevenue = [
  { month: 'Jan', value: 32000 }, { month: 'Feb', value: 28000 }, { month: 'Mar', value: 41000 },
  { month: 'Apr', value: 38000 }, { month: 'May', value: 52000 }, { month: 'Jun', value: 61000 },
];

const categoryBreakdown = [
  { name: 'Immunity', value: 32, color: '#E8B412' },
  { name: 'Hair Care', value: 24, color: '#4A7C59' },
  { name: 'Skin Care', value: 20, color: '#D4688C' },
  { name: "Women's Wellness", value: 14, color: '#7A9E7E' },
  { name: 'Others', value: 10, color: '#8B6F47' },
];

const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.value));

export default function AdminAnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-cream">Analytics</h1>
        <p className="text-cream/40 text-sm mt-1">Revenue, orders, and product performance insights.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <h3 className="font-display text-lg text-cream mb-6">Monthly Revenue</h3>
          <div className="flex items-end justify-between gap-3 h-56">
            {monthlyRevenue.map((m, i) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-3">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(m.value / maxRevenue) * 180}px` }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-gold-600 to-gold-400 relative group"
                >
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {formatCurrency(m.value)}
                  </span>
                </motion.div>
                <span className="text-xs text-cream/40">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-lg text-cream mb-6">Sales by Category</h3>
          <div className="space-y-4">
            {categoryBreakdown.map((cat) => (
              <div key={cat.name}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-cream/60">{cat.name}</span>
                  <span className="text-cream/40">{cat.value}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.value}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        {[
          { label: 'Conversion Rate', value: '3.8%' },
          { label: 'Cart Abandonment', value: '24.6%' },
          { label: 'Repeat Customer Rate', value: '41.2%' },
        ].map((item) => (
          <div key={item.label} className="glass rounded-2xl p-6 text-center">
            <p className="font-display text-3xl gradient-text mb-1">{item.value}</p>
            <p className="text-cream/40 text-xs">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
