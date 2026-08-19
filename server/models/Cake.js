import mongoose from 'mongoose';

const sizeSchema = new mongoose.Schema({
  weight: { type: String, required: true },
  multiplier: { type: Number, required: true }
}, { _id: false });

const cakeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  rating: { type: Number, default: 5 },
  reviewsCount: { type: Number, default: 0, min: 0 },
  isBestSeller: { type: Boolean, default: false },
  isEgglessAvailable: { type: Boolean, default: false },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  prepTime: { type: String, default: '24 Hours' },
  flavour: { type: String, default: 'Vanilla' },
  sizes: { type: [sizeSchema], default: [] },
  tags: { type: [String], default: [] }
}, { timestamps: true, versionKey: false });

export default mongoose.model('Cake', cakeSchema);
