import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    discount: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    image: { type: String, required: true },
    images: [{ type: String }],
    badge: { type: String },
    benefits: [{ type: String }],
    ingredients: [{ type: String }],
    usage: { type: String },
    description: { type: String },
    inStock: { type: Boolean, default: true },
    stockQuantity: { type: Number, default: 100 },
    tags: [{ type: String, index: true }],
  },
  { timestamps: true }
);

ProductSchema.index({ name: 'text', tags: 'text' });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
