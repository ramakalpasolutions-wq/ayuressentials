'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/utils/cn';
import Button from '@/components/ui/Button';
import { blogPosts as initialPosts } from '@/data/products';

export default function AdminBlogsPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const openNew = () => {
    setEditing({ title: '', excerpt: '', category: '', image: '', author: '' });
    setModalOpen(true);
  };

  const openEdit = (post) => {
    setEditing(post);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Blog post deleted');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing.id) {
      setPosts((prev) => prev.map((p) => (p.id === editing.id ? editing : p)));
      toast.success('Blog post updated');
    } else {
      const newPost = {
        ...editing,
        id: Date.now(),
        slug: editing.title.toLowerCase().replace(/\s+/g, '-'),
        date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
        readTime: '5 min read',
      };
      setPosts((prev) => [newPost, ...prev]);
      toast.success('Blog post created');
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl text-cream">Blog Posts</h1>
          <p className="text-cream/40 text-sm mt-1">Create and manage wellness articles.</p>
        </div>
        <Button onClick={openNew} size="md">
          <Plus size={16} /> New Blog Post
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((post) => (
          <div key={post.id} className="glass rounded-2xl overflow-hidden">
            <div className="relative aspect-video bg-black/30">
              {post.image && <Image src={post.image} alt={post.title} fill className="object-cover" />}
            </div>
            <div className="p-4">
              <span className="text-xs text-gold-400">{post.category}</span>
              <h3 className="text-cream text-sm font-medium mt-1 mb-2 line-clamp-2">{post.title}</h3>
              <p className="text-cream/40 text-xs mb-3">{post.date}</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEdit(post)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs text-cream/60 hover:text-gold-400 hover:bg-white/5"
                >
                  <Pencil size={12} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs text-cream/60 hover:text-rose-400 hover:bg-white/5"
                >
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-5">
          <div className="glass-dark rounded-2xl p-6 w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setModalOpen(false)} className="absolute top-5 right-5 text-cream/50 hover:text-cream">
              <X size={18} />
            </button>
            <h3 className="font-display text-xl text-cream mb-6">{editing.id ? 'Edit Post' : 'New Blog Post'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <input
                required
                placeholder="Post Title"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="input-dark w-full rounded-xl px-4 py-3 text-sm"
              />
              <textarea
                required
                placeholder="Excerpt"
                rows={3}
                value={editing.excerpt}
                onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                className="input-dark w-full rounded-xl px-4 py-3 text-sm resize-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="Category"
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="input-dark rounded-xl px-4 py-3 text-sm"
                />
                <input
                  placeholder="Author"
                  value={editing.author}
                  onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                  className="input-dark rounded-xl px-4 py-3 text-sm"
                />
              </div>
              <input
                placeholder="Cover Image URL"
                value={editing.image}
                onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                className="input-dark w-full rounded-xl px-4 py-3 text-sm"
              />
              <Button type="submit" className="w-full" size="lg">
                {editing.id ? 'Update Post' : 'Publish Post'}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
