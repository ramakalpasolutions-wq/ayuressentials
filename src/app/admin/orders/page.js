'use client';

import { useState } from 'react';
import { Search, Eye, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatCurrency, formatDate, cn } from '@/utils/cn';
import { products } from '@/data/products';

const mockOrders = [
  { id: 'ORD-7821', customer: 'Priya Sharma', email: 'priya@email.com', date: '2026-06-10', amount: 1548, status: 'Delivered', items: [products[0], products[3]] },
  { id: 'ORD-7820', customer: 'Rajesh Kumar', email: 'rajesh@email.com', date: '2026-06-09', amount: 1899, status: 'Shipped', items: [products[5]] },
  { id: 'ORD-7819', customer: 'Ananya Patel', email: 'ananya@email.com', date: '2026-06-08', amount: 1299, status: 'Processing', items: [products[4]] },
  { id: 'ORD-7818', customer: 'Vikram Singh', email: 'vikram@email.com', date: '2026-06-07', amount: 649, status: 'Delivered', items: [products[2]] },
  { id: 'ORD-7817', customer: 'Sneha Iyer', email: 'sneha@email.com', date: '2026-06-06', amount: 699, status: 'Shipped', items: [products[6]] },
  { id: 'ORD-7816', customer: 'Arjun Mehta', email: 'arjun@email.com', date: '2026-06-05', amount: 849, status: 'Pending', items: [products[7]] },
];

const statusOptions = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const statusStyles = {
  Delivered: 'bg-forest-500/15 text-forest-400',
  Shipped: 'bg-gold-500/15 text-gold-400',
  Processing: 'bg-cream/10 text-cream/60',
  Pending: 'bg-orange-500/15 text-orange-400',
  Cancelled: 'bg-rose-500/15 text-rose-400',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(mockOrders);
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = orders.filter(
    (o) => o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    toast.success(`Order ${id} marked as ${status}`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-cream">Orders</h1>
        <p className="text-cream/40 text-sm mt-1">View and manage customer orders.</p>
      </div>

      <div className="relative w-full sm:w-80 mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by order ID or customer..."
          className="input-dark w-full rounded-full pl-10 pr-4 py-2.5 text-sm"
        />
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-cream/40 text-xs uppercase tracking-wide">
              <th className="text-left px-5 py-4">Order ID</th>
              <th className="text-left px-5 py-4">Customer</th>
              <th className="text-left px-5 py-4 hidden sm:table-cell">Date</th>
              <th className="text-left px-5 py-4">Amount</th>
              <th className="text-left px-5 py-4">Status</th>
              <th className="text-right px-5 py-4">View</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                <td className="px-5 py-4 text-cream">{order.id}</td>
                <td className="px-5 py-4 text-cream/70">{order.customer}</td>
                <td className="px-5 py-4 text-cream/50 hidden sm:table-cell">{formatDate(order.date)}</td>
                <td className="px-5 py-4 text-gold-400">{formatCurrency(order.amount)}</td>
                <td className="px-5 py-4">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className={cn('text-xs px-2.5 py-1.5 rounded-full border-0 cursor-pointer', statusStyles[order.status])}
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s} className="bg-black text-cream">
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-cream/50 hover:text-gold-400 hover:bg-white/5"
                  >
                    <Eye size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-5">
          <div className="glass-dark rounded-2xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-5 right-5 text-cream/50 hover:text-cream"
            >
              <X size={18} />
            </button>
            <h3 className="font-display text-xl text-cream mb-1">{selectedOrder.id}</h3>
            <p className="text-cream/40 text-sm mb-6">{formatDate(selectedOrder.date)}</p>
            <div className="space-y-2 text-sm mb-6">
              <p className="text-cream/70">Customer: <span className="text-cream">{selectedOrder.customer}</span></p>
              <p className="text-cream/70">Email: <span className="text-cream">{selectedOrder.email}</span></p>
              <p className="text-cream/70">
                Status: <span className={cn('px-2 py-0.5 rounded-full text-xs', statusStyles[selectedOrder.status])}>{selectedOrder.status}</span>
              </p>
            </div>
            <div className="border-t border-white/10 pt-4 space-y-2">
              {selectedOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-cream/70">{item.name}</span>
                  <span className="text-gold-400">{formatCurrency(item.price)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 mt-4 pt-4 flex justify-between">
              <span className="text-cream font-medium">Total</span>
              <span className="text-gold-400 font-medium">{formatCurrency(selectedOrder.amount)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
