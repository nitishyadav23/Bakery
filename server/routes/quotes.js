import express from 'express';

const router = express.Router();

// In-memory quote store fallback
let quotesStore = [
  {
    id: "QTE-1001",
    customerName: "Sophia Martinez",
    email: "sophia.m@example.com",
    phone: "+91 98765 43210",
    eventDate: "2026-09-10",
    guestCount: 50,
    flavourPreference: "Belgian Dark Chocolate & Hazelnut",
    tiers: 2,
    referenceImage: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    specialInstructions: "Needs gold leaf accents and edible pink roses for 30th Anniversary.",
    status: "Pending Quote", // Pending Quote, Quote Sent, Approved, Declined
    quotedPrice: null,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "QTE-1002",
    customerName: "David Chen",
    email: "david.chen@example.com",
    phone: "+91 91122 33445",
    eventDate: "2026-09-15",
    guestCount: 80,
    flavourPreference: "Madagascar Vanilla & Fresh Strawberries",
    tiers: 3,
    referenceImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    specialInstructions: "Minimalist semi-naked cake design for outdoor wedding.",
    status: "Quote Sent",
    quotedPrice: 3200,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

// GET /api/quotes - Fetch custom cake enquiries (Owner View)
router.get('/', async (req, res) => {
  res.json({ success: true, count: quotesStore.length, data: quotesStore });
});

// POST /api/quotes - Submit new custom cake enquiry (Customer View)
router.post('/', async (req, res) => {
  const { customerName, email, phone, eventDate, guestCount, flavourPreference, tiers, referenceImage, specialInstructions } = req.body;

  if (!customerName || !phone || !eventDate) {
    return res.status(400).json({ success: false, message: 'Please provide customer name, phone number, and event date.' });
  }

  const newQuote = {
    id: `QTE-${Math.floor(1000 + Math.random() * 9000)}`,
    customerName,
    email: email || 'customer@example.com',
    phone,
    eventDate,
    guestCount: parseInt(guestCount) || 20,
    flavourPreference: flavourPreference || 'Vanilla Chiffon',
    tiers: parseInt(tiers) || 1,
    referenceImage: referenceImage || 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80',
    specialInstructions: specialInstructions || '',
    status: 'Pending Quote',
    quotedPrice: null,
    createdAt: new Date().toISOString()
  };

  quotesStore.unshift(newQuote);

  res.status(201).json({
    success: true,
    data: newQuote,
    message: `Quote request ${newQuote.id} submitted! Our baker will respond shortly.`
  });
});

// PUT /api/quotes/:id - Update quote price and status (Owner View)
router.put('/:id', async (req, res) => {
  const { quotedPrice, status } = req.body;
  const quoteIndex = quotesStore.findIndex(q => q.id.toLowerCase() === req.params.id.toLowerCase());

  if (quoteIndex === -1) {
    return res.status(404).json({ success: false, message: 'Quote enquiry not found' });
  }

  if (quotedPrice !== undefined) quotesStore[quoteIndex].quotedPrice = parseFloat(quotedPrice);
  if (status) quotesStore[quoteIndex].status = status;

  res.json({
    success: true,
    data: quotesStore[quoteIndex],
    message: `Quote ${req.params.id} updated successfully.`
  });
});

export default router;
