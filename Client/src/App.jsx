import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import CakeCard from './components/CakeCard';
import CakeDetailModal from './components/CakeDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackerModal from './components/OrderTrackerModal';
import CustomCakeModal from './components/CustomCakeModal';
import InvoiceModal from './components/InvoiceModal';
import AdminDashboard from './components/AdminDashboard';
import Toast from './components/Toast';
import { fetchCakes, fetchSettings } from './services/api';
import { Cake, Heart, Award, ShieldCheck, Sparkles } from 'lucide-react';

const FALLBACK_CAKES = [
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

export default function App() {
  // View mode switcher: 'customer' vs 'owner'
  const [viewMode, setViewMode] = useState('customer');

  // Commercial Store Settings State
  const [storeSettings, setStoreSettings] = useState({
    storeName: "L'Élite Bakery & Confectionery",
    currencySymbol: "₹",
    taxRate: 5,
    noticeBanner: "✨ Free Express Delivery on orders over ₹999! Order before 2 PM for same-day delivery."
  });

  const [cakes, setCakes] = useState(FALLBACK_CAKES);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Cart State
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Modal States
  const [activeCakeForDetail, setActiveCakeForDetail] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [activeInvoiceOrder, setActiveInvoiceOrder] = useState(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  // Fetch Store Settings & Catalog
  const loadStoreData = async () => {
    const setRes = await fetchSettings();
    if (setRes && setRes.success && setRes.data) {
      setStoreSettings(setRes.data);
    }
  };

  const loadCakes = async () => {
    const params = {};
    if (selectedCategory !== 'All') params.category = selectedCategory;
    if (searchTerm) params.search = searchTerm;
    if (egglessOnly) params.egglessOnly = 'true';

    const res = await fetchCakes(params);
    if (res && res.success && res.data) {
      setCakes(res.data);
    }
  };

  useEffect(() => {
    loadStoreData();
  }, []);

  useEffect(() => {
    loadCakes();
  }, [selectedCategory, searchTerm, egglessOnly]);

  // Cart Handlers
  const handleAddToCart = (item) => {
    setCartItems(prev => [...prev, item]);
    showToast(`🎂 Added "${item.cakeName}" (${item.size}) to cart!`);
  };

  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems(prev => prev.map((item, i) => i === index ? { ...item, quantity: newQty } : item));
  };

  const handleRemoveCartItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
    showToast('Removed item from cart');
  };

  const handleProceedToCheckout = (data) => {
    setCheckoutData(data);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (order) => {
    setCartItems([]);
    showToast(`✨ Order ${order.id} confirmed!`);
    setActiveInvoiceOrder(order);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header Navigation with View Switcher */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        viewMode={viewMode}
        onToggleViewMode={() => setViewMode(viewMode === 'customer' ? 'owner' : 'customer')}
        storeSettings={storeSettings}
      />

      {/* VIEW MODE 1: STORE OWNER & MERCHANT COMMAND PORTAL */}
      {viewMode === 'owner' ? (
        <main className="container" style={{ flex: 1, paddingBottom: '60px' }}>
          <AdminDashboard
            cakes={cakes}
            onRefreshCakes={loadCakes}
            onNotify={showToast}
            onOpenInvoice={(ord) => setActiveInvoiceOrder(ord)}
          />
        </main>
      ) : (
        /* VIEW MODE 2: CUSTOMER STOREFRONT VIEW */
        <>
          {/* Hero Showcase Banner */}
          <Hero onExploreClick={() => {
            const el = document.getElementById('catalog-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }} />

          {/* Catalog Section */}
          <main className="container" id="catalog-section" style={{ flex: 1, paddingBottom: '60px' }}>
            {/* Section Header */}
            <div style={{ margin: '40px 0 20px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '4px' }}>
                Artisanal Confectionery
              </div>
              <h2 className="font-serif gold-text" style={{ fontSize: '2.4rem' }}>
                Explore Our Signature Cakes
              </h2>
            </div>

            {/* Category & Filter Bar */}
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              egglessOnly={egglessOnly}
              onToggleEggless={() => setEgglessOnly(!egglessOnly)}
            />

            {/* Cake Grid */}
            {cakes.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--color-text-muted)' }}>
                <Cake size={48} strokeWidth={1} style={{ marginBottom: '12px', opacity: 0.5 }} />
                <h3 className="font-serif" style={{ fontSize: '1.4rem' }}>No matching cakes found</h3>
                <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>Try resetting your category or search filters.</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '28px'
              }}>
                {cakes.map((cake) => (
                  <CakeCard
                    key={cake.id}
                    cake={cake}
                    onSelectCake={(selected) => setActiveCakeForDetail(selected)}
                  />
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {/* Cake Detail & Customization Modal */}
      {activeCakeForDetail && (
        <CakeDetailModal
          cake={activeCakeForDetail}
          onClose={() => setActiveCakeForDetail(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
        currencySymbol={storeSettings.currencySymbol}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartData={checkoutData}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Live Order Tracker Modal */}
      <OrderTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
      />

      {/* Custom Cake Designer Request Modal */}
      <CustomCakeModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        onNotify={showToast}
        currencySymbol={storeSettings.currencySymbol}
      />

      {/* Printable Invoice Modal */}
      <InvoiceModal
        isOpen={Boolean(activeInvoiceOrder)}
        onClose={() => setActiveInvoiceOrder(null)}
        order={activeInvoiceOrder}
        storeSettings={storeSettings}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage('')}
      />

      {/* Commercial Storefront Footer */}
      <footer style={{
        background: 'rgba(10, 6, 6, 0.95)',
        borderTop: '1px solid var(--color-border)',
        padding: '40px 0 24px',
        fontSize: '0.85rem',
        color: 'var(--color-text-muted)'
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <div className="font-serif gold-text" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              {storeSettings.storeName || "L'Élite Bakery & Confectionery"}
            </div>
            <div style={{ marginTop: '4px' }}>
              Handcrafted Gourmet Cakes • Same-Day Express Delivery
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Commercial License</span>
          </div>

          <div>
            © {new Date().getFullYear()} {storeSettings.storeName || "L'Élite Bakery"}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

