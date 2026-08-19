import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// GET /api/orders - Get all orders (Admin / Baker view)
router.get('/', async (req, res, next) => {
  try {
  const orders = await Order.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
});

// GET /api/orders/:id - Track order by Order ID
router.get('/:id', async (req, res, next) => {
  try {
  const orderId = req.params.id.toUpperCase().trim();
  const order = await Order.findOne({ id: { $regex: `^${escapeRegex(orderId)}$`, $options: 'i' } }).lean();

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order ID not found. Please check your order code.' });
  }

  res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

// POST /api/orders - Place a new cake order
router.post('/', async (req, res, next) => {
  try {
  const { customerName, email, phone, deliveryAddress, deliveryDate, deliveryTimeSlot, items, totalAmount, paymentMethod } = req.body;

  if (!customerName || !deliveryAddress || !items || !items.length) {
    return res.status(400).json({ success: false, message: 'Please provide required contact info, address, and items.' });
  }

  const orderId = await createOrderId();

  const newOrder = {
    id: orderId,
    customerName,
    email: email || 'customer@bakery.com',
    phone: phone || '+1 (555) 000-0000',
    deliveryAddress,
    deliveryDate: deliveryDate || new Date().toISOString().split('T')[0],
    deliveryTimeSlot: deliveryTimeSlot || '14:00 - 16:00 (Afternoon)',
    items,
    totalAmount: parseFloat(totalAmount) || 0,
    paymentMethod: paymentMethod || 'Card / Online',
    paymentStatus: 'Paid',
    status: 'Received', // Received -> Baking -> Decorating -> Out for Delivery -> Delivered
    createdAt: new Date().toISOString()
  };

  const order = await Order.create(newOrder);

  res.status(201).json({
    success: true,
    data: order,
    message: `Order successfully placed! Track your order with ID: ${order.id}`
  });
  } catch (error) {
    next(error);
  }
});

// PUT /api/orders/:id/status - Update order status (Admin / Baker)
router.put('/:id/status', async (req, res, next) => {
  try {
  const { status } = req.body;
  const validStatuses = ['Received', 'Baking', 'Decorating', 'Out for Delivery', 'Delivered', 'Cancelled'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid order status state' });
  }

  const order = await Order.findOneAndUpdate(
    { id: { $regex: `^${escapeRegex(req.params.id)}$`, $options: 'i' } },
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  res.json({
    success: true,
    data: order,
    message: `Order ${order.id} status updated to ${status}`
  });
  } catch (error) {
    next(error);
  }
});

async function createOrderId() {
  for (let attempts = 0; attempts < 10; attempts += 1) {
    const id = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const exists = await Order.exists({ id });
    if (!exists) return id;
  }
  throw new Error('Could not generate a unique order ID. Please try again.');
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default router;
