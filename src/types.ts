export interface Deal {
  id: string;
  storeId: string;
  storeName: string;
  title: string;
  discountRate: string;
  code: string;
  expiry: string;
  description: string;
  category: string;
}

export interface Store {
  id: string;
  name: string;
  category: 'Fashion' | 'Tech' | 'Dining' | 'Beauty' | 'Entertainment' | 'Services';
  floor: number;
  description: string;
  logo: string;
  x: number;
  y: number;
  rating: number;
  crowdLevel: 'low' | 'medium' | 'high';
  tags: string[];
  openHours: string;
  featuredProducts?: { name: string; price: string; image: string }[];
}

export interface DiningSpot {
  id: string;
  name: string;
  foodType: string;
  floor: number;
  rating: number;
  crowdLevel: 'low' | 'medium' | 'high';
  waitTimeMinutes: number;
  icon: string;
  popularItem: string;
  x: number;
  y: number;
  menu: { name: string; price: string; description: string }[];
}

export interface ParkingSlot {
  id: string;
  level: 'P1' | 'P2';
  zone: 'A' | 'B' | 'C' | 'D';
  number: number;
  status: 'free' | 'occupied';
  isEVCharging: boolean;
  x: number;
  y: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export interface NavigationNode {
  id: string;
  name: string;
  floor: number;
  x: number;
  y: number;
  neighbors: string[]; // Connected node IDs for pathfinding
}
