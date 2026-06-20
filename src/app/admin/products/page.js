'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatCurrency } from '@/utils/cn';
import Button from '@/components/ui/Button';
import { products as initialProducts } from '@/data/products';

export default function AdminProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  const openNew = () => {
    setEditing({ name: '', price: '', category: 'immunity', image: '', inStock: true });
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Product deleted');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing.id) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? editing : p)));
      toast.success('Product updated');
    } else {
      const newProduct = { ...editing, id: String(Date.now()), slug: editing.name.toLowerCase().replace(/\s+/g, '-') };
      setProducts((prev) => [newProduct, ...prev]);
      toast.success('Product added');
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl text-cream">Products</h1>
          <p className="text-cream/40 text-sm mt-1">Manage your product catalog and inventory.</p>
        </div>
        <Button onClick={openNew} size="md">
          <Plus size={16} /> Add Product
        </Button>
      </div>

      <div className="relative w-full sm:w-80 mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="input-dark w-full rounded-full pl-10 pr-4 py-2.5 text-sm"
        />
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-cream/40 text-xs uppercase tracking-wide">
              <th className="text-left px-5 py-4">Product</th>
              <th className="text-left px-5 py-4 hidden sm:table-cell">Category</th>
              <th className="text-left px-5 py-4">Price</th>
              <th className="text-left px-5 py-4 hidden md:table-cell">Stock</th>
              <th className="text-right px-5 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-black/30 flex-shrink-0">
                      {product.image && <Image src={product.image} alt={product.name} fill className="object-cover" />}
                    </div>
                    <span className="text-cream line-clamp-1">{product.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-cream/55 hidden sm:table-cell capitalize">{product.category}</td>
                <td className="px-5 py-4 text-gold-400">{formatCurrency(product.price)}</td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full ${
                      product.inStock ? 'bg-forest-500/15 text-forest-400' : 'bg-rose-500/15 text-rose-400'
                    }`}
                  >
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEdit(product)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-cream/50 hover:text-gold-400 hover:bg-white/5"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-cream/50 hover:text-rose-400 hover:bg-white/5"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-5">
          <div className="glass-dark rounded-2xl p-6 w-full max-w-lg relative">
            <button onClick={() => setModalOpen(false)} className="absolute top-5 right-5 text-cream/50 hover:text-cream">
              <X size={18} />
            </button>
            <h3 className="font-display text-xl text-cream mb-6">{editing.id ? 'Edit Product' : 'Add Product'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <input
                required
                placeholder="Product Name"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="input-dark w-full rounded-xl px-4 py-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="number"
                  placeholder="Price (₹)"
                  value={editing.price}
                  onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                  className="input-dark rounded-xl px-4 py-3 text-sm"
                />
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="input-dark rounded-xl px-4 py-3 text-sm"
                >
                  <option value="immunity" className="bg-black">Immunity</option>
                  <option value="digestive" className="bg-black">Digestive Care</option>
                  <option value="hair" className="bg-black">Hair Care</option>
                  <option value="skin" className="bg-black">Skin Care</option>
                </select>
              </div>
              <input
                placeholder="Image URL"
                value={editing.image}
                onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                className="input-dark w-full rounded-xl px-4 py-3 text-sm"
              />
              <Button type="submit" className="w-full" size="lg">
                {editing.id ? 'Update Product' : 'Add Product'}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
