export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 'sticker-1',
    name: 'Minimalist Moon',
    description: 'Beautiful minimalist moon design for your laptop or phone',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1545814050-fea89bb52845?w=400&h=400&fit=crop',
    category: 'Space',
  },
  {
    id: 'sticker-2',
    name: 'Retro Flower',
    description: 'Vintage-inspired flower with warm colors',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1586717107191-e89c1bfc7563?w=400&h=400&fit=crop',
    category: 'Nature',
  },
  {
    id: 'sticker-3',
    name: 'Geometric Rainbow',
    description: 'Modern geometric pattern with vibrant colors',
    price: 30.00,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop',
    category: 'Abstract',
  },
  {
    id: 'sticker-4',
    name: 'Mountain Peak',
    description: 'Serene mountain landscape design',
    price: 27.50,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    category: 'Nature',
  },
  {
    id: 'sticker-5',
    name: 'Cosmic Stars',
    description: 'Ethereal cosmic design with stars and nebula',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1444080748397-f442aa95c3e5?w=400&h=400&fit=crop',
    category: 'Space',
  },
  {
    id: 'sticker-6',
    name: 'Palm Sunset',
    description: 'Tropical palm tree at golden hour',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1469022563149-aa64ffc8acca?w=400&h=400&fit=crop',
    category: 'Nature',
  },
];
