import mongoose, { Schema, models } from 'mongoose';
const ProductSchema = new Schema({
  name: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true },
  description: { type: String, required: true }, price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true }, image: { type: String, required: true },
  stock: { type: Number, default: 0, min: 0 }, featured: { type: Boolean, default: false },
  ingredients: { type: String, default: '' }
}, { timestamps: true });
export default models.Product || mongoose.model('Product', ProductSchema);
