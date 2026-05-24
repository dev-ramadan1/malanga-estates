// Mock Database for Malanga Estates

export interface Property {
  id: string;
  title: string;
  location: string;
  city: string;
  country: string;
  price: number;
  priceStr: string;
  beds: number;
  baths: number;
  sqft: number;
  garages: number;
  yearBuilt: number;
  description: string;
  type: 'Villa' | 'Penthouse' | 'House' | 'Apartment';
  category: 'For Sale' | 'For Rent';
  image: string;
  gallery: string[];
  amenities: string[];
  featured: boolean;
  isNew?: boolean;
  priceStrRent?: string;
  // Map positioning for custom interactive map (values normalized 0-100 for responsive CSS layout)
  mapX: number; 
  mapY: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  phone: string;
  email: string;
  linkedin: string;
}

export const properties: Property[] = [
  {
    id: 'modern-mansion',
    title: 'Modern Mansion',
    location: 'East Legon, Accra',
    city: 'Accra',
    country: 'Ghana',
    price: 3750000,
    priceStr: '$3,750,000',
    beds: 6,
    baths: 7,
    sqft: 5800,
    garages: 2,
    yearBuilt: 2023,
    description: 'A stunning modern mansion featuring luxurious finishes, spacious living areas, and breathtaking views. Designed for comfort and elegance. The open-plan layout creates a seamless flow between indoor and outdoor entertainment spaces, complete with a state-of-the-art temperature-controlled wine cellar and private chef\'s kitchen.',
    type: 'Villa',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Swimming Pool', 'Home Theater', 'Smart Home', '24/7 Security', 'Wine Cellar', 'Gym'],
    featured: true,
    isNew: true,
    mapX: 63,
    mapY: 28
  },
  {
    id: 'palm-paradise-villa',
    title: 'Palm Paradise Villa',
    location: 'Labadi, Accra',
    city: 'Accra',
    country: 'Ghana',
    price: 2400000,
    priceStr: '$2,400,000',
    beds: 4,
    baths: 5,
    sqft: 5800,
    garages: 2,
    yearBuilt: 2024,
    description: 'Escape to a serene oasis in the heart of Labadi. This tropical modern villa merges organic materials with geometric architecture. Expansive glass walls open up to a private pool deck lined with towering palm trees, offering the ultimate coastal indoor-outdoor lifestyle.',
    type: 'Villa',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257592-4871e5fbe7c5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Swimming Pool', 'Smart Home', '24/7 Security', 'Beach Access', 'Outdoor Kitchen'],
    featured: true,
    isNew: true,
    mapX: 30,
    mapY: 93
  },
  {
    id: 'luxury-penthouse',
    title: 'Luxury Penthouse',
    location: 'Cantonments, Accra',
    city: 'Accra',
    country: 'Ghana',
    price: 1850000,
    priceStr: '$1,850,000',
    beds: 4,
    baths: 5,
    sqft: 4900,
    garages: 2,
    yearBuilt: 2022,
    description: 'Suspended in the clouds above Cantonments, this duplex penthouse sets a new benchmark for metropolitan luxury. Enjoy double-height living areas, a private rooftop plunge pool, bespoke marble fixtures, and full floor-to-ceiling panoramic glass walls looking over the skyline.',
    type: 'Penthouse',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Rooftop Pool', 'Home Theater', 'Smart Home', '24/7 Security', 'Concierge Service', 'Gym'],
    featured: true,
    mapX: 10,
    mapY: 69
  },
  {
    id: 'oceanview-villa',
    title: 'Oceanview Villa',
    location: 'Cantonments, Accra',
    city: 'Accra',
    country: 'Ghana',
    price: 2950000,
    priceStr: '$2,950,000',
    beds: 5,
    baths: 5,
    sqft: 4500,
    garages: 3,
    yearBuilt: 2023,
    description: 'A spectacular villa looking out over the Atlantic horizon, constructed with clean minimal aesthetics and premium materials. High ceiling portals flood the space with natural ocean light, emphasizing the custom-crafted wood paneling and natural granite floors.',
    type: 'Villa',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Swimming Pool', 'Smart Home', '24/7 Security', 'Ocean Panorama', 'Elevator', 'Wine Cellar'],
    featured: true,
    mapX: 42,
    mapY: 53
  },
  {
    id: 'skyline-residence',
    title: 'The Skyline Residence',
    location: 'Airport Residential, Accra',
    city: 'Accra',
    country: 'Ghana',
    price: 2100000,
    priceStr: '$2,100,000',
    beds: 4,
    baths: 5,
    sqft: 3500,
    garages: 2,
    yearBuilt: 2024,
    description: 'Situated in the premium Airport Residential Area, this architecturally striking block embodies elegant luxury living. Features expansive loft rooms, fully integrated automated smart devices, and private landscaped courtyard wraps.',
    type: 'Apartment',
    category: 'For Rent',
    priceStrRent: '$7,500 / mo',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Gym', 'Rooftop Lounge', 'Smart Home', '24/7 Security', 'Underground Parking', 'Pool'],
    featured: false,
    mapX: 70,
    mapY: 65
  },
  {
    id: 'beachfront-villa',
    title: 'Beachfront Villa',
    location: 'Kokrobite, Ghana',
    city: 'Kokrobite',
    country: 'Ghana',
    price: 3200000,
    priceStr: '$3,200,000',
    beds: 5,
    baths: 6,
    sqft: 5000,
    garages: 2,
    yearBuilt: 2023,
    description: 'An expansive modern beachfront masterpiece right on the sandy coast of Kokrobite. Wake up to direct ocean waves, host in an expansive pool cabana setup, and relax in a private courtyard featuring indigenous tropical plantings.',
    type: 'Villa',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566752229-2524d61c57e6?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Beach Access', 'Infinity Pool', '24/7 Security', 'Wine Cellar', 'Outdoor Kitchen', 'Guest House'],
    featured: false,
    mapX: 85,
    mapY: 82
  },
  {
    id: 'contemporary-home',
    title: 'Contemporary Home',
    location: 'Tresano Valley, Accra',
    city: 'Accra',
    country: 'Ghana',
    price: 1650000,
    priceStr: '$1,650,000',
    beds: 3,
    baths: 3,
    sqft: 2800,
    garages: 1,
    yearBuilt: 2021,
    description: 'Nestled in the lush hillsides of Tresano Valley, this contemporary dwelling features sustainable architectural elements, solar integrations, and stunning window framings showcasing green valley views.',
    type: 'House',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Solar Power', 'Gym', 'Smart Home', '24/7 Security', 'Lush Garden', 'Rainwater Harvesting'],
    featured: false,
    mapX: 20,
    mapY: 40
  },
  {
    id: 'signature-mansion',
    title: 'Signature Mansion',
    location: 'East Legon, Accra',
    city: 'Accra',
    country: 'Ghana',
    price: 4350000,
    priceStr: '$4,350,000',
    beds: 7,
    baths: 8,
    sqft: 6500,
    garages: 3,
    yearBuilt: 2024,
    description: 'A monument of architectural grandiosity in premium East Legon. Outfitted with bespoke Italian marble, an 18-seat digital home theater, custom spa room, and a massive dynamic wrap-around swimming pool.',
    type: 'Villa',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Swimming Pool', 'Home Theater', 'Smart Home', '24/7 Security', 'Private Spa', 'Wine Cellar', 'Elevator'],
    featured: false,
    mapX: 52,
    mapY: 15
  },
  {
    id: 'hillside-retreat',
    title: 'Hillside Retreat',
    location: 'Aburi, Ghana',
    city: 'Aburi',
    country: 'Ghana',
    price: 1450000,
    priceStr: '$1,450,000',
    beds: 3,
    baths: 5,
    sqft: 2400,
    garages: 1,
    yearBuilt: 2022,
    description: 'Escape the heat of the capital at this magnificent hillside retreat in Aburi. Cool mountain breezes flow through large wooden shutter decks, revealing unmatched mist-covered valley views. Ideal for tranquility seekers.',
    type: 'House',
    category: 'For Sale',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257592-4871e5fbe7c5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Mountain View', 'Lush Garden', '24/7 Security', 'Solar Power', 'Wine Cellar', 'Fireplace'],
    featured: false,
    mapX: 90,
    mapY: 10
  }
];

export const agents: Agent[] = [
  {
    id: 'ama-serwaa',
    name: 'Ama Serwaa',
    role: 'Luxury Property Specialist',
    experience: '5+ Years Experience',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 20 123 4567',
    email: 'ama@malangaestates.com',
    linkedin: '#'
  },
  {
    id: 'kwame-mensah',
    name: 'Kwame Mensah',
    role: 'Senior Real Estate Advisor',
    experience: '7+ Years Experience',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 24 987 6543',
    email: 'kwame@malangaestates.com',
    linkedin: '#'
  },
  {
    id: 'akosua-boateng',
    name: 'Akosua Boateng',
    role: 'Property Consultant',
    experience: '4+ Years Experience',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 27 555 8888',
    email: 'akosua@malangaestates.com',
    linkedin: '#'
  },
  {
    id: 'kofi-adjei',
    name: 'Kofi Adjei',
    role: 'Real Estate Expert',
    experience: '6+ Years Experience',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 50 222 3344',
    email: 'kofi@malangaestates.com',
    linkedin: '#'
  },
  {
    id: 'nana-yow-oppong',
    name: 'Nana Yow Oppong',
    role: 'Investment Specialist',
    experience: '5+ Years Experience',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 20 444 5555',
    email: 'nana@malangaestates.com',
    linkedin: '#'
  },
  {
    id: 'abena-owusu',
    name: 'Abena Owusu',
    role: 'Client Relations Manager',
    experience: '6+ Years Experience',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 24 333 9999',
    email: 'abena@malangaestates.com',
    linkedin: '#'
  },
  {
    id: 'ethan-thompson',
    name: 'Ethan Thompson',
    role: 'Luxury Property Advisor',
    experience: '8+ Years Experience',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 26 777 1111',
    email: 'ethan@malangaestates.com',
    linkedin: '#'
  },
  {
    id: 'michael-johnson',
    name: 'Michael Johnson',
    role: 'Real Estate Consultant',
    experience: '5+ Years Experience',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&h=300&q=80',
    phone: '+233 27 666 4444',
    email: 'michael@malangaestates.com',
    linkedin: '#'
  }
];
