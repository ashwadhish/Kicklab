const SEED_SNEAKERS = [
  {
    id: 'snk-01', name: 'Apex Volt Runner X', brand: 'Nike', category: 'Running',
    price: 11999, mrp: 14999, rating: 4.9, store: 'Kochi Sole Vault', city: 'Kochi', tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'snk-02', name: 'AeroStreet Low 04', brand: 'Adidas', category: 'Streetwear',
    price: 8999, mrp: 10999, rating: 4.8, store: 'SoleCraft Mumbai', city: 'Mumbai', tag: 'New Drop',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'snk-03', name: 'Monolith Obsidian High', brand: 'Jordan', category: 'Limited',
    price: 16499, mrp: 19999, rating: 4.9, store: 'Capital Kicks', city: 'New Delhi', tag: 'Limited',
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'snk-04', name: 'CloudMesh Studio Pro', brand: 'New Balance', category: 'Sports',
    price: 9499, mrp: 11499, rating: 4.7, store: 'Indiranagar Laces', city: 'Bengaluru', tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'snk-05', name: 'Neon Pulse Custom 1', brand: 'CSS Studio', category: 'Custom',
    price: 12999, mrp: 14999, rating: 5.0, store: 'Custom Sneaker Studio', city: 'Kochi', tag: 'Customizable',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'snk-06', name: 'Velvet Court Classic', brand: 'Puma', category: 'Casual',
    price: 6499, mrp: 7999, rating: 4.6, store: 'Chennai Tread Co.', city: 'Chennai', tag: 'New Drop',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'snk-07', name: 'Stealth Carbon Elite', brand: 'Nike', category: 'Sports',
    price: 14299, mrp: 16999, rating: 4.8, store: 'Hyderabad DropLab', city: 'Hyderabad', tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'snk-08', name: 'Off-White Canvas Drift', brand: 'Asics', category: 'Streetwear',
    price: 7999, mrp: 9499, rating: 4.7, store: 'Kochi Sole Vault', city: 'Kochi', tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80'
  }
];

const SEED_STORES = [
  { id: 'str-1', name: 'Kochi Sole Vault', city: 'Kochi, Kerala', rating: 4.9, hours: '10:00 AM – 9:30 PM', count: 142, image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80' },
  { id: 'str-2', name: 'SoleCraft Mumbai', city: 'Bandra West, Mumbai', rating: 4.8, hours: '11:00 AM – 10:00 PM', count: 230, image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80' },
  { id: 'str-3', name: 'Indiranagar Laces', city: 'Bengaluru, Karnataka', rating: 4.8, hours: '10:30 AM – 9:00 PM', count: 185, image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80' },
  { id: 'str-4', name: 'Capital Kicks', city: 'Connaught Place, Delhi', rating: 4.9, hours: '10:00 AM – 9:00 PM', count: 310, image: 'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=800&q=80' }
];

const LOCATIONS_DATA = [
  { id: 'loc-1', name: 'Kochi Sole Vault', city: 'Kochi', pin: '682001', address: 'MG Road, Ernakulam, Kochi', phone: '+91 484 555 0192', rating: 4.9, hours: '10:00 AM – 9:30 PM', x: 34, y: 74, image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=600&q=80' },
  { id: 'loc-2', name: 'SoleCraft Mumbai', city: 'Mumbai', pin: '400050', address: 'Linking Road, Bandra West, Mumbai', phone: '+91 22 5550 1144', rating: 4.8, hours: '11:00 AM – 10:00 PM', x: 26, y: 48, image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=600&q=80' },
  { id: 'loc-3', name: 'Indiranagar Laces', city: 'Bengaluru', pin: '560038', address: '100 Feet Road, Indiranagar, Bengaluru', phone: '+91 80 5550 8821', rating: 4.8, hours: '10:30 AM – 9:00 PM', x: 46, y: 63, image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=80' },
  { id: 'loc-4', name: 'Capital Kicks', city: 'New Delhi', pin: '110001', address: 'Inner Circle, Connaught Place, Delhi', phone: '+91 11 5550 3319', rating: 4.9, hours: '10:00 AM – 9:00 PM', x: 48, y: 24, image: 'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=600&q=80' }
];

const COMPARE_DATA = [
  { id: 'snk-01', name: 'Apex Volt Runner X', store: 'Kochi Sole Vault', city: 'Kochi', rating: 4.9, eta: '2 days', price: 11999 },
  { id: 'snk-01', name: 'Apex Volt Runner X', store: 'SoleCraft Mumbai', city: 'Mumbai', rating: 4.8, eta: '3 days', price: 12499 },
  { id: 'snk-03', name: 'Monolith Obsidian High', store: 'Capital Kicks', city: 'New Delhi', rating: 4.9, eta: '3 days', price: 16499 },
  { id: 'snk-03', name: 'Monolith Obsidian High', store: 'Indiranagar Laces', city: 'Bengaluru', rating: 4.7, eta: '4 days', price: 15999 }
];