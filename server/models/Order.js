import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  cakeId: { type: String, required: true },
  cakeName: { type: String, required: true },
  size: { type: String, required: true },
  isEggless: { type: Boolean, default: false },
  customText: { type: String, default: '' },
  unitPrice: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 1 },
  addons: { type: [String], default: [] }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  customerName: { type: String, required: true, trim: true },
  email: { type: String, default: 'customer@bakery.com', trim: true },
  phone: { type: String, default: '+1 (555) 000-0000', trim: true },
  deliveryAddress: { type: String, required: true, trim: true },
  deliveryDate: { type: String, required: true },
  deliveryTimeSlot: { type: String, required: true },
  items: { type: [orderItemSchema], required: true },
  totalAmount: { type: Number, required: true, min: 0 },
  paymentMethod: { type: String, default: 'Card / Online' },
  paymentStatus: { type: String, default: 'Paid' },
  status: { type: String, default: 'Received' }
}, { timestamps: true, versionKey: false });

export default mongoose.model('Order', orderSchema);
