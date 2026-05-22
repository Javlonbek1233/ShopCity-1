import { Store, DiningSpot, Deal, ParkingSlot, NavigationNode } from '../types';

export const STORES: Store[] = [
  // Floor 1 Stores (Luxury Fashion & Services)
  {
    id: 'gucci',
    name: 'Gucci Atelier',
    category: 'Fashion',
    floor: 1,
    description: 'High-end Italian fashion house showcasing exquisite leather goods, accessories, and seasonal collections with custom smart mirror fittings.',
    logo: '✨',
    x: 180,
    y: 120,
    rating: 4.9,
    crowdLevel: 'medium',
    tags: ['Luxury', 'Apparel', 'Leather Goods', 'Tailoring'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'Ophidia GG Medium Tote', price: '$1,650', image: '👜' },
      { name: 'Gucci Re-Web Sneaker', price: '$890', image: '👟' }
    ]
  },
  {
    id: 'prada',
    name: 'Prada Linea',
    category: 'Fashion',
    floor: 1,
    description: 'Futuristic modern luxury boutique providing curated apparel, minimalist nylon backpacks, and virtual eyewear simulation closets.',
    logo: '🎭',
    x: 350,
    y: 120,
    rating: 4.8,
    crowdLevel: 'low',
    tags: ['Luxury', 'Minimalist', 'Eyewear', 'Bags'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'Saffiano Leather Shoulder Bag', price: '$2,400', image: '🎒' },
      { name: 'Prada America\'s Cup Patent Leather', price: '$850', image: '👞' }
    ]
  },
  {
    id: 'rolex',
    name: 'Rolex Chronos',
    category: 'Fashion',
    floor: 1,
    description: 'Luxury Swiss watch manufacturer specializing in elegant fine chronometers, premium customer service lounge, and dynamic hologram display cabinets.',
    logo: '👑',
    x: 520,
    y: 120,
    rating: 4.95,
    crowdLevel: 'high',
    tags: ['Watches', 'Luxury', 'Jewelry', ' Swiss-made'],
    openHours: '11:00 AM - 9:00 PM',
    featuredProducts: [
      { name: 'Submariner Date Green Cerachrom', price: '$10,800', image: '⌚' },
      { name: 'Daytona Cosmograph Oystersteel', price: '$15,100', image: '⏱️' }
    ]
  },
  {
    id: 'chanel',
    name: 'Chanel Beauty & Fine Arts',
    category: 'Beauty',
    floor: 1,
    description: 'Bespoke Parisian elegance showcasing classic fragrances, customizable skincare analyses, and luxurious visual couture showcases.',
    logo: '💄',
    x: 690,
    y: 120,
    rating: 4.8,
    crowdLevel: 'medium',
    tags: ['Beauty', 'Fragrances', 'Cosmetics', 'Luxury'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'Chanel No. 5 Eau de Parfum', price: '$165', image: '🧴' },
      { name: 'Rouge Allure Velvet Luminous', price: '$48', image: '👄' }
    ]
  },
  {
    id: 'dyson',
    name: 'Dyson Home Ecosystem',
    category: 'Tech',
    floor: 1,
    description: 'Innovative technologies featuring smart home air purifiers, hypervelocity hair styling zones, and multi-cyclone premium vacuum trials.',
    logo: '🌬️',
    x: 820,
    y: 150,
    rating: 4.7,
    crowdLevel: 'medium',
    tags: ['Appliances', 'Gadgets', 'Smart Home', 'Tech'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'Dyson Airwrap Multi-Styler', price: '$599', image: '💇' },
      { name: 'Dyson V15 Detect Total Clean', price: '$749', image: '🧹' }
    ]
  },

  // Floor 2 Stores (Tech, Beauty, Entertainment)
  {
    id: 'apple',
    name: 'Apple Genesis Lab',
    category: 'Tech',
    floor: 2,
    description: 'Architectural masterpiece showcasing futuristic spatial computing displays, smart integration pods, and comprehensive Apple Vision demos.',
    logo: '🍏',
    x: 180,
    y: 380,
    rating: 4.9,
    crowdLevel: 'high',
    tags: ['Smartphones', 'Computers', 'Wearables', 'Laptops'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'Apple Vision Pro Spatial Computer', price: '$3,499', image: '🥽' },
      { name: 'iPhone 16 Pro Max 512GB', price: '$1,399', image: '📱' }
    ]
  },
  {
    id: 'sony',
    name: 'Sony Matrix Zone',
    category: 'Tech',
    floor: 2,
    description: 'Immersive entertainment playground focusing on cutting-edge home cinema displays, active noise-cancelling headphones, and full PlayStation VR hubs.',
    logo: '🎮',
    x: 350,
    y: 380,
    rating: 4.75,
    crowdLevel: 'medium',
    tags: ['Gaming', 'Audio', 'TVs', 'Gadgets'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'PlayStation 5 Pro Digital Edition', price: '$699', image: '🖥️' },
      { name: 'WH-1000XM5 ANC Headphones', price: '$399', image: '🎧' }
    ]
  },
  {
    id: 'sephora',
    name: 'Sephora Smart Glow',
    category: 'Beauty',
    floor: 2,
    description: 'Modern beauty store featuring digital skin tone analysis stations, customizable smart mirrors, and hundreds of top fragrances and makeup lines.',
    logo: '💅',
    x: 520,
    y: 380,
    rating: 4.6,
    crowdLevel: 'medium',
    tags: ['Makeup', 'Cosmetics', 'Skin Care', 'Youth'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'Drunk Elephant Protini Polypeptide', price: '$68', image: '🧪' },
      { name: 'Fenty Beauty Gloss Bomb Shimmer', price: '$22', image: '💄' }
    ]
  },
  {
    id: 'lego',
    name: 'Lego Matrix World',
    category: 'Entertainment',
    floor: 2,
    description: 'Large interactive play center providing custom parts makers, giant animated brick statues, and high-tech robotic kit trial layouts.',
    logo: '🧱',
    x: 690,
    y: 380,
    rating: 4.8,
    crowdLevel: 'high',
    tags: ['Toys', 'Family', 'DIY', 'Hobby'],
    openHours: '10:00 AM - 10:00 PM',
    featuredProducts: [
      { name: 'Lego Icons Concorde Jet Concept', price: '$199', image: '✈️' },
      { name: 'Lego Technic Mars Rover', price: '$219', image: '🚀' }
    ]
  },
  {
    id: 'cyber_arcade',
    name: 'Cyber Arcade & VR',
    category: 'Entertainment',
    floor: 2,
    description: 'Futuristic arcade gaming lounge equipped with fully immersive flight simulation chairs, classic retro machine racks, and group VR challenges.',
    logo: '👾',
    x: 820,
    y: 350,
    rating: 4.85,
    crowdLevel: 'high',
    tags: ['Arcade', 'VR', 'Simulator', 'Social'],
    openHours: '10:00 AM -Midnight',
    featuredProducts: [
      { name: 'VR Omni-Directional Pod Run', price: '$25 / session', image: '🏃' },
      { name: 'Retro Arcade All-Day Pass', price: '$40', image: '🎫' }
    ]
  }
];

export const DINING_SPOTS: DiningSpot[] = [
  {
    id: 'sushi_zen',
    name: 'Sushi Zen & SAKE Gate',
    foodType: 'Japanese Standard',
    floor: 3,
    rating: 4.9,
    crowdLevel: 'medium',
    waitTimeMinutes: 15,
    icon: '🍣',
    popularItem: 'Holographic Dragon Roll',
    x: 200,
    y: 250,
    menu: [
      { name: 'Wagyu Aburi Nigiri', price: '$35', description: 'Seared premium wagyu beef on vinegared rice with gold leaf particles.' },
      { name: 'Signature Dragon Roll', price: '$24', description: 'Spicy tuna, cucumber, topped with avocado, unagi, and custom glazes.' },
      { name: 'Matcha Smoked Tiramisu', price: '$14', description: 'Elegant layered dessert served with a smoke dome experience.' }
    ]
  },
  {
    id: 'burger_lab',
    name: 'The Burger Molecular Lab',
    foodType: 'American Gourmet',
    floor: 3,
    rating: 4.7,
    crowdLevel: 'high',
    waitTimeMinutes: 25,
    icon: '🍔',
    popularItem: 'Volcano Truffle Infusion',
    x: 400,
    y: 250,
    menu: [
      { name: 'Truffle Volcano Burger', price: '$19', description: 'Dry-aged beef patty with liquid cheddar volcanic pour and wild black truffle.' },
      { name: 'Neon Crispy Waffle Fries', price: '$8', description: 'Spiced spiral fries served with interactive dipping test tubes.' },
      { name: 'Frozen Nitrogen Milkshake', price: '$10', description: 'Hyper-chilled chocolate shake with cold smoking vapor.' }
    ]
  },
  {
    id: 'taco_galaxy',
    name: 'Taco Galaxy & Tequila Bar',
    foodType: 'Mexican Street',
    floor: 3,
    rating: 4.8,
    crowdLevel: 'low',
    waitTimeMinutes: 5,
    icon: '🌮',
    popularItem: 'Cosmic Birria Plate',
    x: 600,
    y: 250,
    menu: [
      { name: 'Birria Consomé Tacos', price: '$16', description: 'Slow-stewed beef flank in spiced soup inside crispy cheesy tortillas.' },
      { name: 'Quantum Guacamole Trio', price: '$12', description: 'Three variations of mashed avocados decorated with premium herbs.' },
      { name: 'Hibiscus Nitro Margarita', price: '$14', description: 'Smoky, aerated special cocktail with a frozen salt rim.' }
    ]
  },
  {
    id: 'espresso_bar',
    name: 'Aurora Espresso Station',
    foodType: 'Cafe & Artisanal Bread',
    floor: 3,
    rating: 4.65,
    crowdLevel: 'medium',
    waitTimeMinutes: 8,
    icon: '☕',
    popularItem: 'Gold Dust Macchiato',
    x: 800,
    y: 250,
    menu: [
      { name: 'Velvet Aurora Flat White', price: '$6.50', description: 'Double shot espresso infused with organic lavender syrups and custom foam art.' },
      { name: 'Shimmering Almond Croissant', price: '$7.00', description: 'Buttery flaky pastry loaded with almond paste and dynamic gold flakes.' },
      { name: 'Cold Brew Rose Tonic', price: '$8.00', description: 'Nitrogenated cold brew cut with tonic and organic rose water extract.' }
    ]
  }
];

export const DEALS: Deal[] = [
  {
    id: 'deal_gucci',
    storeId: 'gucci',
    storeName: 'Gucci Atelier',
    title: 'Vanguard Smart Pass Deal',
    discountRate: '15% OFF',
    code: 'GUCCI-SMART-15',
    expiry: 'Valid for 7 Days',
    description: 'Get an exclusive 15% discount on top of current custom seasonal leather collections. Applies when booking a slot via our fitting smart locker setup.',
    category: 'Fashion'
  },
  {
    id: 'deal_rolex',
    storeId: 'rolex',
    storeName: 'Rolex Chronos',
    title: 'Complimentary Precision Kit',
    discountRate: 'GIFT W/ WATCH',
    code: 'ROLEX-ZEIT-GENESIS',
    expiry: 'Limited Slots',
    description: 'Claim a premium mechanical watch winder & customized micro-cleaning apparatus upon purchase of any Oyster Perpetual Oyster Steel watch.',
    category: 'Fashion'
  },
  {
    id: 'deal_sony',
    storeId: 'sony',
    storeName: 'Sony Matrix Zone',
    title: 'PlayStation Bundle Pack',
    discountRate: '$100 REBATE',
    code: 'SONY-VR-BUNDLE',
    expiry: 'End of Month',
    description: 'Save $100 instantly on a full VR headset dynamic bundle, containing dual controllers and copies of two featured simulator campaigns.',
    category: 'Tech'
  },
  {
    id: 'deal_sushi',
    storeId: 'sushi_zen',
    storeName: 'Sushi Zen & SAKE Gate',
    title: 'Midweek Aburi Nigiri Platter',
    discountRate: 'BOGO FREE',
    code: 'SUSHI-ZEN-ABURI',
    expiry: 'Mon - Thu 2-6 PM',
    description: 'Order any regular Nigiri combo plate and claim a complimentary Wagyu flame-seared selection containing dynamic gold caviar powder.',
    category: 'Dining'
  },
  {
    id: 'deal_apple',
    storeId: 'apple',
    storeName: 'Apple Genesis Lab',
    title: 'Vision Accessory Starter Pack',
    discountRate: '25% COMPLEMENT',
    code: 'APPLE-VISION-25',
    expiry: 'This Weekend Only',
    description: 'Get 25% discount off custom carrying cases and auxiliary focus lenses with any secure transaction involving an Apple Vision Headset.',
    category: 'Tech'
  }
];

// Generate visual layout nodes for our shopping complex map
// This lets pathfinding draw gorgeous neon lines connecting corridors to stores!
export const NAVIGATION_NODES: NavigationNode[] = [
  // Corridors / Intersections (Floor 1)
  { id: 'node_f1_entrance_west', name: 'West Grand Atrium Entrance', floor: 1, x: 80, y: 220, neighbors: ['node_f1_corridor_1'] },
  { id: 'node_f1_corridor_1', name: 'West Galleria Corridor', floor: 1, x: 260, y: 220, neighbors: ['node_f1_entrance_west', 'node_f1_corridor_2', 'node_f1_gucci', 'node_f1_elevator_west'] },
  { id: 'node_f1_corridor_2', name: 'Central Grand Fountain', floor: 1, x: 500, y: 220, neighbors: ['node_f1_corridor_1', 'node_f1_corridor_3', 'node_f1_prada', 'node_f1_rolex'] },
  { id: 'node_f1_corridor_3', name: 'East Promenade Corridor', floor: 1, x: 740, y: 220, neighbors: ['node_f1_corridor_2', 'node_f1_entrance_east', 'node_f1_chanel', 'node_f1_dyson', 'node_f1_elevator_east'] },
  { id: 'node_f1_entrance_east', name: 'East Plaza Entrance', floor: 1, x: 920, y: 220, neighbors: ['node_f1_corridor_3'] },

  // Escalators / Elevators
  { id: 'node_f1_elevator_west', name: 'West Elevators', floor: 1, x: 260, y: 300, neighbors: ['node_f1_corridor_1', 'node_f2_elevator_west'] },
  { id: 'node_f1_elevator_east', name: 'East Glass Lift', floor: 1, x: 740, y: 300, neighbors: ['node_f1_corridor_3', 'node_f2_elevator_east'] },

  // Stores (Floor 1) - connected to adjacent corridors
  { id: 'node_f1_gucci', name: 'Gucci Atelier', floor: 1, x: 180, y: 150, neighbors: ['node_f1_corridor_1'] },
  { id: 'node_f1_prada', name: 'Prada Linea', floor: 1, x: 350, y: 150, neighbors: ['node_f1_corridor_2'] },
  { id: 'node_f1_rolex', name: 'Rolex Chronos', floor: 1, x: 520, y: 150, neighbors: ['node_f1_corridor_2'] },
  { id: 'node_f1_chanel', name: 'Chanel Beauty', floor: 1, x: 690, y: 150, neighbors: ['node_f1_corridor_3'] },
  { id: 'node_f1_dyson', name: 'Dyson Home', floor: 1, x: 820, y: 170, neighbors: ['node_f1_corridor_3'] },

  // Floor 2 Nodes
  { id: 'node_f2_corridor_1', name: 'Second Floor West Rim', floor: 2, x: 260, y: 280, neighbors: ['node_f2_elevator_west', 'node_f2_corridor_2', 'node_f2_apple', 'node_f2_sony'] },
  { id: 'node_f2_corridor_2', name: 'Central Bridge & Balcony', floor: 2, x: 500, y: 280, neighbors: ['node_f2_corridor_1', 'node_f2_corridor_3', 'node_f2_sephora'] },
  { id: 'node_f2_corridor_3', name: 'Second Floor East Wing', floor: 2, x: 740, y: 280, neighbors: ['node_f2_corridor_2', 'node_f2_elevator_east', 'node_f2_lego', 'node_f2_cyber'] },

  { id: 'node_f2_elevator_west', name: 'West Elevators', floor: 2, x: 260, y: 200, neighbors: ['node_f1_elevator_west', 'node_f2_corridor_1', 'node_f3_elevator_west'] },
  { id: 'node_f2_elevator_east', name: 'East Glass Lift', floor: 2, x: 740, y: 200, neighbors: ['node_f1_elevator_east', 'node_f2_corridor_3', 'node_f3_elevator_east'] },

  { id: 'node_f2_apple', name: 'Apple Lab', floor: 2, x: 180, y: 350, neighbors: ['node_f2_corridor_1'] },
  { id: 'node_f2_sony', name: 'Sony Zone', floor: 2, x: 350, y: 350, neighbors: ['node_f2_corridor_1'] },
  { id: 'node_f2_sephora', name: 'Sephora Glow', floor: 2, x: 520, y: 350, neighbors: ['node_f2_corridor_2'] },
  { id: 'node_f2_lego', name: 'Lego World', floor: 2, x: 690, y: 350, neighbors: ['node_f2_corridor_3'] },
  { id: 'node_f2_cyber', name: 'Cyber Arcade', floor: 2, x: 820, y: 330, neighbors: ['node_f2_corridor_3'] },

  // Floor 3 (Food Court)
  { id: 'node_f3_corridor_central', name: 'Grand Sky Food Hall Corridor', floor: 3, x: 500, y: 180, neighbors: ['node_f3_elevator_west', 'node_f3_elevator_east', 'node_f3_sushi', 'node_f3_burger', 'node_f3_taco', 'node_f3_coffee'] },
  { id: 'node_f3_elevator_west', name: 'West Elevators', floor: 3, x: 260, y: 180, neighbors: ['node_f2_elevator_west', 'node_f3_corridor_central'] },
  { id: 'node_f3_elevator_east', name: 'East Glass Lift', floor: 3, x: 740, y: 180, neighbors: ['node_f2_elevator_east', 'node_f3_corridor_central'] },

  { id: 'node_f3_sushi', name: 'Sushi Zen', floor: 3, x: 200, y: 240, neighbors: ['node_f3_corridor_central'] },
  { id: 'node_f3_burger', name: 'Burger Lab', floor: 3, x: 400, y: 240, neighbors: ['node_f3_corridor_central'] },
  { id: 'node_f3_taco', name: 'Taco Galaxy', floor: 3, x: 600, y: 240, neighbors: ['node_f3_corridor_central'] },
  { id: 'node_f3_coffee', name: 'Aurora Espresso', floor: 3, x: 800, y: 240, neighbors: ['node_f3_corridor_central'] }
];

// Helper pathfinder utilizing BFS (simplest robust grid router)
export function getShortestPath(startNodeId: string, endNodeId: string): NavigationNode[] {
  const queue: string[][] = [[startNodeId]];
  const visited = new Set<string>([startNodeId]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const lastNodeId = path[path.length - 1];

    if (lastNodeId === endNodeId) {
      return path.map(id => NAVIGATION_NODES.find(n => n.id === id)!).filter(Boolean);
    }

    const lastNode = NAVIGATION_NODES.find(n => n.id === lastNodeId);
    if (!lastNode) continue;

    for (const neighborId of lastNode.neighbors) {
      if (!visited.has(neighborId)) {
        visited.add(neighborId);
        queue.push([...path, neighborId]);
      }
    }
  }

  // Fallback: search for cross-floor pathways explicitly using elevators
  return [];
}

// Visual parking deck spots layout with Occupancy Sensors
export const PARKING_DECK: ParkingSlot[] = [
  // level P1 - Gold/VIP & Valet
  { id: 'p1_a1', level: 'P1', zone: 'A', number: 1, status: 'occupied', isEVCharging: true, x: 120, y: 150 },
  { id: 'p1_a2', level: 'P1', zone: 'A', number: 2, status: 'free', isEVCharging: true, x: 200, y: 150 },
  { id: 'p1_a3', level: 'P1', zone: 'A', number: 3, status: 'occupied', isEVCharging: false, x: 280, y: 150 },
  { id: 'p1_b1', level: 'P1', zone: 'B', number: 1, status: 'occupied', isEVCharging: false, x: 400, y: 150 },
  { id: 'p1_b2', level: 'P1', zone: 'B', number: 2, status: 'free', isEVCharging: false, x: 480, y: 150 },
  { id: 'p1_b3', level: 'P1', zone: 'B', number: 3, status: 'free', isEVCharging: false, x: 560, y: 150 },
  { id: 'p1_c1', level: 'P1', zone: 'C', number: 1, status: 'occupied', isEVCharging: false, x: 680, y: 150 },
  { id: 'p1_c2', level: 'P1', zone: 'C', number: 2, status: 'occupied', isEVCharging: false, x: 760, y: 150 },
  { id: 'p1_c3', level: 'P1', zone: 'C', number: 3, status: 'occupied', isEVCharging: false, x: 840, y: 150 },

  { id: 'p1_a4', level: 'P1', zone: 'A', number: 4, status: 'occupied', isEVCharging: false, x: 120, y: 350 },
  { id: 'p1_a5', level: 'P1', zone: 'A', number: 5, status: 'free', isEVCharging: false, x: 200, y: 350 },
  { id: 'p1_a6', level: 'P1', zone: 'A', number: 6, status: 'free', isEVCharging: false, x: 280, y: 350 },
  { id: 'p1_b4', level: 'P1', zone: 'B', number: 4, status: 'occupied', isEVCharging: false, x: 400, y: 350 },
  { id: 'p1_b5', level: 'P1', zone: 'B', number: 5, status: 'occupied', isEVCharging: false, x: 480, y: 350 },
  { id: 'p1_b6', level: 'P1', zone: 'B', number: 6, status: 'free', isEVCharging: false, x: 560, y: 350 },
  { id: 'p1_c4', level: 'P1', zone: 'C', number: 4, status: 'occupied', isEVCharging: true, x: 680, y: 350 },
  { id: 'p1_c5', level: 'P1', zone: 'C', number: 5, status: 'free', isEVCharging: true, x: 760, y: 350 },
  { id: 'p1_c6', level: 'P1', zone: 'C', number: 6, status: 'occupied', isEVCharging: false, x: 840, y: 350 },

  // Level P2 - Standard Extended Deck
  { id: 'p2_a1', level: 'P2', zone: 'A', number: 1, status: 'occupied', isEVCharging: false, x: 120, y: 150 },
  { id: 'p2_a2', level: 'P2', zone: 'A', number: 2, status: 'free', isEVCharging: false, x: 200, y: 150 },
  { id: 'p2_a3', level: 'P2', zone: 'A', number: 3, status: 'free', isEVCharging: false, x: 280, y: 150 },
  { id: 'p2_b1', level: 'P2', zone: 'B', number: 1, status: 'occupied', isEVCharging: false, x: 400, y: 150 },
  { id: 'p2_b2', level: 'P2', zone: 'B', number: 2, status: 'free', isEVCharging: false, x: 480, y: 150 },
  { id: 'p2_b3', level: 'P2', zone: 'B', number: 3, status: 'occupied', isEVCharging: false, x: 560, y: 150 },
  { id: 'p2_c1', level: 'P2', zone: 'C', number: 1, status: 'occupied', isEVCharging: false, x: 680, y: 150 },
  { id: 'p2_c2', level: 'P2', zone: 'C', number: 2, status: 'occupied', isEVCharging: false, x: 760, y: 150 },
  { id: 'p2_c3', level: 'P2', zone: 'C', number: 3, status: 'free', isEVCharging: false, x: 840, y: 150 },

  { id: 'p2_a4', level: 'P2', zone: 'A', number: 4, status: 'free', isEVCharging: false, x: 120, y: 350 },
  { id: 'p2_a5', level: 'P2', zone: 'A', number: 5, status: 'free', isEVCharging: false, x: 200, y: 350 },
  { id: 'p2_a6', level: 'P2', zone: 'A', number: 6, status: 'occupied', isEVCharging: false, x: 280, y: 350 },
  { id: 'p2_b4', level: 'P2', zone: 'B', number: 4, status: 'occupied', isEVCharging: false, x: 400, y: 350 },
  { id: 'p2_b5', level: 'P2', zone: 'B', number: 5, status: 'free', isEVCharging: false, x: 480, y: 350 },
  { id: 'p2_b6', level: 'P2', zone: 'B', number: 6, status: 'free', isEVCharging: false, x: 560, y: 350 },
  { id: 'p2_c4', level: 'P2', zone: 'C', number: 4, status: 'occupied', isEVCharging: false, x: 680, y: 350 },
  { id: 'p2_c5', level: 'P2', zone: 'C', number: 5, status: 'free', isEVCharging: false, x: 760, y: 350 },
  { id: 'p2_c6', level: 'P2', zone: 'C', number: 6, status: 'free', isEVCharging: false, x: 840, y: 350 }
];
