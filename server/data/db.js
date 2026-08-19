import mongoose from 'mongoose';
import Cake from '../models/Cake.js';
import Order from '../models/Order.js';

export const INITIAL_CAKES = [
  {
    "id": "cake-1",
    "name": "Royal Dark Truffle Cake",
    "category": "Chocolate",
    "price": 649,
    "rating": 4.9,
    "reviewsCount": 128,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Multi-layered Dutch dark chocolate sponge filled with silky Belgian truffle ganache and topped with 24k edible gold leaf foil.",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Dark Chocolate",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Best Seller",
      "Signature",
      "Rich Cocoa"
    ]
  },
  {
    "id": "cake-8",
    "name": "Espresso Hazelnut Praline",
    "category": "Chocolate",
    "price": 720,
    "rating": 4.8,
    "reviewsCount": 63,
    "isBestSeller": false,
    "isEgglessAvailable": false,
    "description": "Dark espresso soaked chocolate layers filled with crunchy caramelised hazelnut praline and dark chocolate ganache drip.",
    "image": "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Coffee Hazelnut",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Coffee Lovers",
      "Gourmet",
      "Nutty"
    ]
  },
  {
    "id": "cake-9",
    "name": "Belgian Triple Chocolate Mousse",
    "category": "Chocolate",
    "price": 799,
    "rating": 5,
    "reviewsCount": 142,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Three layers of dark, milk, and white Belgian chocolate mousse set over a flourless chocolate biscuit crust.",
    "image": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Triple Chocolate Mousse",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Triple Layer",
      "Mousse",
      "Rich"
    ]
  },
  {
    "id": "cake-10",
    "name": "Ferrero Rocher Crunch Royale",
    "category": "Chocolate",
    "price": 850,
    "rating": 4.9,
    "reviewsCount": 185,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Crunchy wafer praline and Nutella cream layered between chocolate sponge, topped with whole Ferrero Rocher chocolates.",
    "image": "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Hazelnut Nutella",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Ferrero Rocher",
      "Nutella",
      "Premium"
    ]
  },
  {
    "id": "cake-2",
    "name": "Fresh Berry Blossom Sponge",
    "category": "Fruit",
    "price": 599,
    "rating": 4.8,
    "reviewsCount": 94,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Light Madagascar vanilla bean sponge infused with wild berry compote, topped with fresh organic strawberries and blueberries.",
    "image": "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    "prepTime": "12 Hours",
    "flavour": "Vanilla Berry",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Fresh Fruit",
      "Light & Airy",
      "Organic"
    ]
  },
  {
    "id": "cake-7",
    "name": "Mango Passionfruit Delight",
    "category": "Fruit",
    "price": 649,
    "rating": 4.9,
    "reviewsCount": 75,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Tropical Alphonso mango puree mousseline paired with zesty passionfruit curd on a light vanilla chiffon base.",
    "image": "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=800&q=80",
    "prepTime": "12 Hours",
    "flavour": "Mango Passionfruit",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Seasonal",
      "Tropical",
      "Refreshing"
    ]
  },
  {
    "id": "cake-11",
    "name": "Wild Blueberry Lemon Chiffon",
    "category": "Fruit",
    "price": 620,
    "rating": 4.7,
    "reviewsCount": 68,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Zesty Meyer lemon curd and wild blueberry compote layered inside a delicate vanilla chiffon cake with lemon whipped frosting.",
    "image": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    "prepTime": "18 Hours",
    "flavour": "Blueberry Lemon",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Zesty",
      "Citrus Berry",
      "Fresh"
    ]
  },
  {
    "id": "cake-12",
    "name": "Pineapple Coconut Tropical Breeze",
    "category": "Fruit",
    "price": 550,
    "rating": 4.6,
    "reviewsCount": 52,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Caramelized crushed Hawaiian pineapples layered with coconut cream mousse and toasted coconut flakes.",
    "image": "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=800&q=80",
    "prepTime": "12 Hours",
    "flavour": "Pineapple Coconut",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Tropical",
      "Pina Colada",
      "Classic"
    ]
  },
  {
    "id": "cake-3",
    "name": "Salted Caramel Biscoff Drip",
    "category": "Caramel",
    "price": 699,
    "rating": 5,
    "reviewsCount": 210,
    "isBestSeller": true,
    "isEgglessAvailable": false,
    "description": "Decadent Biscoff spread infused layers dripping with golden brown butter salted caramel sauce and topped with crunchy Biscoff cookies.",
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Caramel Cookie",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Trending",
      "Caramel Drip",
      "Crunchy"
    ]
  },
  {
    "id": "cake-13",
    "name": "Dulce de Leche Caramel Walnut",
    "category": "Caramel",
    "price": 749,
    "rating": 4.8,
    "reviewsCount": 78,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Argentinian Dulce de Leche caramel spread layered with toasted Chilean walnuts and caramelised brown butter frosting.",
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Dulce de Leche",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Caramel Walnut",
      "Rich",
      "Indulgent"
    ]
  },
  {
    "id": "cake-14",
    "name": "Butterscotch Crunch Royale",
    "category": "Caramel",
    "price": 580,
    "rating": 4.7,
    "reviewsCount": 110,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Crunchy butterscotch pralines blended into soft vanilla cream frosting and golden butterscotch drizzle.",
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "prepTime": "12 Hours",
    "flavour": "Butterscotch",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Butterscotch",
      "Crunchy",
      "Popular"
    ]
  },
  {
    "id": "cake-1786776095285",
    "name": "Golden Dulce de Leche",
    "category": "Caramel",
    "price": 520,
    "rating": 5,
    "reviewsCount": 45,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Layers of vanilla chiffon cake soaked in tres leches, filled with dulce de leche and toasted pecans.",
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Dulce de Leche & Pecan",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "New Arrival",
      "Artisanal"
    ]
  },
  {
    "id": "cake-4",
    "name": "Velvet Crimson Rose",
    "category": "Red Velvet",
    "price": 620,
    "rating": 4.7,
    "reviewsCount": 86,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Traditional Southern red velvet cake layered with ultra-smooth tangy cream cheese frosting and sprinkled with crimson cake crumbs.",
    "image": "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80",
    "prepTime": "18 Hours",
    "flavour": "Cream Cheese Red Velvet",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Classic",
      "Romantic",
      "Soft Frosting"
    ]
  },
  {
    "id": "cake-15",
    "name": "Crimson Velvet Berry Cheesecake",
    "category": "Red Velvet",
    "price": 780,
    "rating": 4.9,
    "reviewsCount": 95,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Fusion of classic red velvet sponge layered with baked New York cream cheese and fresh raspberries.",
    "image": "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Red Velvet Cheesecake",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Cheesecake Fusion",
      "Berry",
      "Gourmet"
    ]
  },
  {
    "id": "cake-16",
    "name": "Rose & Cream Red Velvet",
    "category": "Red Velvet",
    "price": 670,
    "rating": 4.8,
    "reviewsCount": 48,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Infused with damask rose essence and layered with white chocolate cream cheese buttercream and organic rose petals.",
    "image": "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Rose Red Velvet",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Floral Rose",
      "Romantic",
      "Luxury"
    ]
  },
  {
    "id": "cake-1786776290063",
    "name": "Ruby Rosewater Velvet",
    "category": "Red Velvet",
    "price": 480,
    "rating": 5,
    "reviewsCount": 52,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Exquisite rosewater-infused red velvet layers paired with a light cream cheese whip and edible rose petals.",
    "image": "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Rosewater & Crimson Cocoa",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "New Arrival",
      "Artisanal"
    ]
  },
  {
    "id": "cake-5",
    "name": "Grand Tier Wedding Floral",
    "category": "Wedding",
    "price": 1499,
    "rating": 4.9,
    "reviewsCount": 42,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Elegant double-tiered celebratory cake frosted with smooth white chocolate Swiss meringue buttercream and adorned with handcrafted sugar roses.",
    "image": "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    "prepTime": "48 Hours",
    "flavour": "White Chocolate Almond",
    "sizes": [
      {
        "weight": "2.0 kg",
        "multiplier": 1
      },
      {
        "weight": "3.0 kg",
        "multiplier": 1.5
      },
      {
        "weight": "5.0 kg",
        "multiplier": 2.3
      }
    ],
    "tags": [
      "Celebration",
      "Double Tier",
      "Luxury"
    ]
  },
  {
    "id": "cake-17",
    "name": "Pearl & Gold Opulence Wedding Tier",
    "category": "Wedding",
    "price": 1899,
    "rating": 5,
    "reviewsCount": 29,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Triple tier masterpiece decorated with edible sugar pearls, 24k leaf accents, and French vanilla bean buttercream.",
    "image": "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    "prepTime": "72 Hours",
    "flavour": "Vanilla Bean Almond",
    "sizes": [
      {
        "weight": "3.0 kg",
        "multiplier": 1
      },
      {
        "weight": "5.0 kg",
        "multiplier": 1.6
      },
      {
        "weight": "8.0 kg",
        "multiplier": 2.4
      }
    ],
    "tags": [
      "Triple Tier",
      "Opulence",
      "Grand Wedding"
    ]
  },
  {
    "id": "cake-18",
    "name": "Rustic Elegant Naked Wedding Tier",
    "category": "Wedding",
    "price": 1299,
    "rating": 4.8,
    "reviewsCount": 36,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Rustic semi-naked cake layered with whipped mascarpone cream, fresh figs, blackberries, and rosemary sprigs.",
    "image": "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    "prepTime": "48 Hours",
    "flavour": "Mascarpone Berry",
    "sizes": [
      {
        "weight": "2.0 kg",
        "multiplier": 1
      },
      {
        "weight": "4.0 kg",
        "multiplier": 1.8
      }
    ],
    "tags": [
      "Naked Tier",
      "Rustic",
      "Boho Wedding"
    ]
  },
  {
    "id": "cake-1786776464212",
    "name": "Vintage Pearl Cascade",
    "category": "Wedding",
    "price": 1200,
    "rating": 5,
    "reviewsCount": 31,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Three tiers of delicate almond cake layered with vanilla bean buttercream and fresh raspberry reduction, finished with sugar pearls.",
    "image": "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Almond Vanilla & Raspberry",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "New Arrival",
      "Artisanal"
    ]
  },
  {
    "id": "cake-6",
    "name": "Matcha Pistachio Cloud",
    "category": "Vegan",
    "price": 680,
    "rating": 4.6,
    "reviewsCount": 38,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "100% Plant-based Japanese Ceremonial Matcha green tea cake layered with roasted Sicilian pistachio cream and coconut whip frosting.",
    "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Matcha Pistachio",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "100% Vegan",
      "Plant Based",
      "Nutty"
    ]
  },
  {
    "id": "cake-19",
    "name": "Organic Vegan Dark Chocolate Fudge",
    "category": "Vegan",
    "price": 650,
    "rating": 4.9,
    "reviewsCount": 82,
    "isBestSeller": true,
    "isEgglessAvailable": true,
    "description": "Rich 70% dark chocolate sponge made with organic coconut sugar, cold-pressed avocado, and maple chocolate ganache.",
    "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    "prepTime": "18 Hours",
    "flavour": "Dark Chocolate Fudge",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "100% Vegan",
      "Organic",
      "Dairy Free"
    ]
  },
  {
    "id": "cake-20",
    "name": "Vegan Coconut Vanilla Almond Cloud",
    "category": "Vegan",
    "price": 599,
    "rating": 4.7,
    "reviewsCount": 60,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Light almond meal sponge layered with whipped coconut milk cream and flaked roasted almonds.",
    "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    "prepTime": "18 Hours",
    "flavour": "Coconut Almond",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "Gluten Friendly",
      "Vegan",
      "Almond"
    ]
  },
  {
    "id": "cake-1786776552452",
    "name": "Vegan Chocolate Avocado",
    "category": "Vegan",
    "price": 490,
    "rating": 5,
    "reviewsCount": 40,
    "isBestSeller": false,
    "isEgglessAvailable": true,
    "description": "Decadent eggless and dairy-free chocolate cake layered with a rich dark chocolate avocado fudge frosting.",
    "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    "prepTime": "24 Hours",
    "flavour": "Fudge Cocoa & Avocado",
    "sizes": [
      {
        "weight": "0.5 kg",
        "multiplier": 1
      },
      {
        "weight": "1.0 kg",
        "multiplier": 1.8
      },
      {
        "weight": "2.0 kg",
        "multiplier": 3.4
      }
    ],
    "tags": [
      "New Arrival",
      "Artisanal"
    ]
  }
];

export const INITIAL_ORDERS = [
  {
    id: "ORD-9821",
    customerName: "Sophia Martinez",
    email: "sophia@example.com",
    phone: "+91 98765 43210",
    deliveryAddress: "742 Park Street, Flat 4B, Bandra West, Mumbai",
    deliveryDate: "2026-08-16",
    deliveryTimeSlot: "14:00 - 16:00 (Afternoon)",
    items: [
      {
        cakeId: "cake-1",
        cakeName: "Royal Dark Truffle Cake",
        size: "1.0 kg",
        isEggless: true,
        customText: "Happy 25th Birthday Chloe!",
        unitPrice: 1168.00,
        quantity: 1,
        addons: ["Sparkler Candles", "Birthday Topper"]
      }
    ],
    totalAmount: 1218.00,
    paymentMethod: "Credit Card (Visa ending in 4242)",
    paymentStatus: "Paid",
    status: "Baking", // Received -> Baking -> Decorating -> Out for Delivery -> Delivered
    createdAt: "2026-08-15T08:30:00Z"
  },
  {
    id: "ORD-9822",
    customerName: "Liam Johnson",
    email: "liam.j@example.com",
    phone: "+91 91234 56789",
    deliveryAddress: "128 MG Road, Indiranagar, Bengaluru",
    deliveryDate: "2026-08-15",
    deliveryTimeSlot: "18:00 - 20:00 (Evening)",
    items: [
      {
        cakeId: "cake-3",
        cakeName: "Salted Caramel Biscoff Drip",
        size: "0.5 kg",
        isEggless: false,
        customText: "Congrats on Promotion!",
        unitPrice: 699.00,
        quantity: 1,
        addons: ["Greeting Card"]
      }
    ],
    totalAmount: 749.00,
    paymentMethod: "UPI / Digital Wallet",
    paymentStatus: "Paid",
    status: "Decorating",
    createdAt: "2026-08-15T09:15:00Z"
  }
];

export async function connectDatabase() {
  const connectionString = process.env.MONGODB_URI;

  if (!connectionString) {
    throw new Error('MONGODB_URI is not set. Copy .env.example to .env and add your MongoDB connection string.');
  }

  await mongoose.connect(connectionString);
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  await seedDatabase();
}

async function seedDatabase() {
  const [cakeCount, orderCount] = await Promise.all([Cake.countDocuments(), Order.countDocuments()]);

  if (cakeCount === 0) {
    await Cake.insertMany(INITIAL_CAKES);
    console.log(`Seeded ${INITIAL_CAKES.length} cakes into MongoDB.`);
  }

  if (orderCount === 0) {
    await Order.insertMany(INITIAL_ORDERS);
    console.log(`Seeded ${INITIAL_ORDERS.length} orders into MongoDB.`);
  }
}
