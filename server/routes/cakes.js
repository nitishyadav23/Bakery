import express from 'express';
import Cake from '../models/Cake.js';

const router = express.Router();

// GET /api/cakes - List cakes with query filters
router.get('/', async (req, res, next) => {
  try {
  const { category, search, egglessOnly } = req.query;
  const filters = {};

  if (category && category !== 'All') {
    filters.category = { $regex: `^${escapeRegex(category)}$`, $options: 'i' };
  }

  if (search) {
    const pattern = { $regex: escapeRegex(search), $options: 'i' };
    filters.$or = [{ name: pattern }, { description: pattern }, { flavour: pattern }, { tags: pattern }];
  }

  if (egglessOnly === 'true') {
    filters.isEgglessAvailable = true;
  }

  const cakes = await Cake.find(filters).lean();
  res.json({ success: true, count: cakes.length, data: cakes });
  } catch (error) {
    next(error);
  }
});

// GET /api/cakes/:id - Get single cake
router.get('/:id', async (req, res, next) => {
  try {
  const cake = await Cake.findOne({ id: req.params.id }).lean();
  if (!cake) {
    return res.status(404).json({ success: false, message: 'Cake not found' });
  }
  res.json({ success: true, data: cake });
  } catch (error) {
    next(error);
  }
});

// POST /api/cakes - Add new cake product (Admin)
router.post('/', async (req, res, next) => {
  try {
  const { name, category, price, description, image, flavour, tags, isEgglessAvailable } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ success: false, message: 'Missing required cake details' });
  }

  const newCake = {
    id: `cake-${Date.now()}`,
    name,
    category: category || 'Signature',
    price: parseFloat(price),
    rating: 5.0,
    reviewsCount: 1,
    isBestSeller: false,
    isEgglessAvailable: Boolean(isEgglessAvailable),
    description: description || 'Freshly baked artisanal gourmet cake.',
    image: image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    prepTime: '24 Hours',
    flavour: flavour || 'Vanilla',
    sizes: [
      { weight: "0.5 kg", multiplier: 1 },
      { weight: "1.0 kg", multiplier: 1.8 },
      { weight: "2.0 kg", multiplier: 3.4 }
    ],
    tags: tags || ['New Arrival', 'Artisanal']
  };

  const cake = await Cake.create(newCake);

  res.status(201).json({ success: true, data: cake, message: 'New cake successfully added' });
  } catch (error) {
    next(error);
  }
});

// PUT /api/cakes/:id - Edit cake product (Admin)
router.put('/:id', async (req, res, next) => {
  try {
  const cake = await Cake.findOneAndUpdate({ id: req.params.id }, req.body, { new: true, runValidators: true });
  if (!cake) {
    return res.status(404).json({ success: false, message: 'Cake not found' });
  }

  res.json({ success: true, data: cake, message: 'Cake details updated successfully' });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cakes/:id - Remove cake product (Admin)
router.delete('/:id', async (req, res, next) => {
  try {
  const cake = await Cake.findOneAndDelete({ id: req.params.id });
  if (!cake) {
    return res.status(404).json({ success: false, message: 'Cake not found' });
  }

  res.json({ success: true, message: 'Cake product removed from catalog' });
  } catch (error) {
    next(error);
  }
});

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default router;
