import mongoose, { Schema, models } from 'mongoose';
const OrderSchema = new Schema({
  customer: { name: { type: String, required: true }, email: { type: String, required: true }, phone: { type: String, required: true }, address: { type: String, required: true }, city: { type: String, required: true } },
  items: [{ product: { type: Schema.Types.ObjectId, ref: 'Product' }, name: String, image: String, price: Number, quantity: Number }],
  total: { type: Number, required: true }, status: { type: String, enum: ['Pending','Processing','Shipped','Delivered','Cancelled'], default: 'Pending' }
}, { timestamps: true });
export default models.Order || mongoose.model('Order', OrderSchema);
