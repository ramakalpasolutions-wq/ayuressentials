'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  TrendingUp,
  ShoppingBag,
  Users,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  Eye,
} from 'lucide-react'
import { formatCurrency } from '@/utils/cn'
import Counter from '@/components/ui/Counter'

const stats = [
  {
    label: 'Total Revenue',
    value: 487320,
    prefix: '₹',
    icon: IndianRupee,
    change: '+12.4%',
    up: true,
  },
  {
    label: 'Total Orders',
    value: 2847,
    icon: ShoppingBag,
    change: '+8.2%',
    up: true,
  },
  {
    label: 'Total Customers',
    value: 1923,
    icon: Users,
    change: '+15.1%',
    up: true,
  },
  {
    label: 'Avg. Order Value',
    value: 1712,
    prefix: '₹',
    icon: TrendingUp,
    change: '-2.1%',
    up: false,
  },
]

const recentOrders = [
  { id: 'ORD-7821', customer: 'Priya Sharma', amount: 1548, status: 'Delivered', date: '2 hours ago' },
  { id: 'ORD-7820', customer: 'Rajesh Kumar', amount: 1899, status: 'Shipped', date: '5 hours ago' },
  { id: 'ORD-7819', customer: 'Ananya Patel', amount: 1299, status: 'Processing', date: '8 hours ago' },
  { id: 'ORD-7818', customer: 'Vikram Singh', amount: 649, status: 'Delivered', date: '1 day ago' },
  { id: 'ORD-7817', customer: 'Sneha Iyer', amount: 699, status: 'Shipped', date: '1 day ago' },
]

const topProducts = [
  { name: 'Keshavardhak Hair Oil', sales: 412, revenue: 164800 },
  { name: 'Ashwagandha Root Extract', sales: 387, revenue: 116100 },
  { name: "Shatavari Women's Wellness", sales: 298, revenue: 89400 },
  { name: 'Pure Himalayan Shilajit', sales: 256, revenue: 128000 },
  { name: 'Triphala Digestive Tonic', sales: 198, revenue: 49500 },
]

const statusStyles = {
  Delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Shipped: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Processing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
}

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1
            className="text-3xl font-semibold mb-2"
            style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
          >
            Dashboard Overview
          </h1>
          <p className="text-sm text-white/50">
            Welcome back. Here&apos;s what&apos;s happening with your store today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="glass rounded-xl px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/[0.06] transition"
          >
            Last 30 days
          </button>
          <button
            className="rounded-xl px-4 py-2 text-sm font-medium"
            style={{
              background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
              color: '#111',
            }}
          >
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="glass rounded-2xl p-6 hover:bg-white/[0.04] transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(232, 180, 18, 0.12)' }}
                >
                  <Icon size={20} style={{ color: 'var(--gold-light)' }} />
                </div>
                <span
                  className={`text-xs flex items-center gap-1 px-2 py-1 rounded-full ${
                    stat.up
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-rose-500/10 text-rose-400'
                  }`}
                >
                  {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {stat.change}
                </span>
              </div>

              <p
                className="text-3xl font-semibold mb-1.5"
                style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
              >
                <Counter value={stat.value} prefix={stat.prefix} />
              </p>
              <p className="text-sm text-white/50">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders — takes 2 columns */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2
                className="text-xl font-semibold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
              >
                Recent Orders
              </h2>
              <p className="text-xs text-white/40">Latest 5 orders from your store</p>
            </div>
            <Link
              href="/admin/orders"
              className="text-xs flex items-center gap-1.5 transition hover:gap-2"
              style={{ color: 'var(--gold-light)' }}
            >
              View all <Eye size={12} />
            </Link>
          </div>

          {/* Table-like list */}
          <div className="space-y-2">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="grid grid-cols-12 items-center gap-4 px-4 py-3.5 rounded-xl hover:bg-white/[0.03] transition-colors group"
              >
                {/* Order ID + Customer */}
                <div className="col-span-5">
                  <p className="text-sm font-medium text-white/90 mb-0.5">{order.id}</p>
                  <p className="text-xs text-white/45">{order.customer}</p>
                </div>

                {/* Date */}
                <div className="col-span-3 text-xs text-white/40">
                  {order.date}
                </div>

                {/* Status */}
                <div className="col-span-2 flex justify-start">
                  <span
                    className={`text-[10px] px-2.5 py-1 rounded-full border uppercase tracking-wider font-medium ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Amount */}
                <div className="col-span-2 text-right">
                  <p
                    className="text-sm font-semibold"
                    style={{ color: 'var(--gold-light)' }}
                  >
                    {formatCurrency(order.amount)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products — 1 column */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2
                className="text-xl font-semibold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
              >
                Top Products
              </h2>
              <p className="text-xs text-white/40">Best sellers this month</p>
            </div>
            <Package size={16} className="text-white/30" />
          </div>

          <div className="space-y-5">
            {topProducts.map((product, i) => {
              const maxSales = topProducts[0].sales
              const percentage = (product.sales / maxSales) * 100

              return (
                <div key={product.name}>
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="text-xs font-mono w-5 text-center"
                      style={{ color: 'var(--gold-light)' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white/90 truncate">{product.name}</p>
                    </div>
                    <span className="text-xs text-white/50 flex-shrink-0">
                      {product.sales}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="ml-8 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6">
          <p className="text-sm text-white/50 mb-2">New Customers This Week</p>
          <div className="flex items-end justify-between">
            <p
              className="text-2xl font-semibold"
              style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
            >
              <Counter value={147} />
            </p>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">
              +23%
            </span>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <p className="text-sm text-white/50 mb-2">Pending Orders</p>
          <div className="flex items-end justify-between">
            <p
              className="text-2xl font-semibold"
              style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
            >
              <Counter value={28} />
            </p>
            <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400">
              Needs attention
            </span>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <p className="text-sm text-white/50 mb-2">Low Stock Items</p>
          <div className="flex items-end justify-between">
            <p
              className="text-2xl font-semibold"
              style={{ fontFamily: "'Playfair Display', serif", color: 'var(--cream)' }}
            >
              <Counter value={12} />
            </p>
            <Link
              href="/admin/products"
              className="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 hover:bg-rose-500/15 transition"
            >
              Restock now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}