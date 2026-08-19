import express from 'express';

const router = express.Router();

let storeSettings = {
  storeName: "L'Éelite Bakery & Confectionery",
  currencySymbol: "₹",
  currencyCode: "INR",
  taxRate: 5, // 5% GST / VAT
  freeDeliveryThreshold: 999,
  deliveryCharge: 99,
  noticeBanner: "✨ Free Express Delivery on orders over ₹999! Order before 2 PM for same-day delivery.",
  contactPhone: "+91 98765 43210",
  contactEmail: "orders@lelitebakery.com",
  operatingHours: "08:00 AM - 10:00 PM Daily",
  acceptingOrders: true
};

let promoCodes = [
  { code: "WELCOME10", discountPercent: 10, minOrder: 500, active: true },
  { code: "BAKERY15", discountPercent: 15, minOrder: 1000, active: true },
  { code: "GOLD20", discountPercent: 20, minOrder: 2000, active: true }
];

// GET /api/settings - Fetch commercial settings
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: storeSettings
  });
});

// PUT /api/settings - Update commercial settings (Owner View)
router.put('/', (req, res) => {
  storeSettings = { ...storeSettings, ...req.body };
  res.json({
    success: true,
    data: storeSettings,
    message: "Store commercial settings updated successfully."
  });
});

// GET /api/settings/promos - Fetch active promo codes
router.get('/promos', (req, res) => {
  res.json({
    success: true,
    data: promoCodes
  });
});

// POST /api/settings/promos - Validate promo code
router.post('/promos/validate', (req, res) => {
  const { code, cartAmount } = req.body;
  if (!code) return res.status(400).json({ success: false, message: 'Promo code required' });

  const promo = promoCodes.find(p => p.code.toUpperCase() === code.toUpperCase().trim() && p.active);
  if (!promo) {
    return res.status(404).json({ success: false, message: 'Invalid or expired promo code' });
  }

  if (cartAmount && cartAmount < promo.minOrder) {
    return res.status(400).json({
      success: false,
      message: `Code ${promo.code} requires a minimum order of ${storeSettings.currencySymbol}${promo.minOrder}`
    });
  }

  res.json({
    success: true,
    data: promo,
    message: `Promo code ${promo.code} applied! ${promo.discountPercent}% discount.`
  });
});

export default router;
