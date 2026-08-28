export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Basic T-shirt',
    price: 150000,
    description: '100% cotton T-shirt, very breathable and absorbs sweat well. Suitable for daily use.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    name: 'Men's Jeans',
    price: 450000,
    description: 'Stretch denim jeans, providing maximum comfort.',
    image: 'https://images.unsplash.com/photo-1542272604-780c8d10b78c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    name: 'Sports Sneakers',
    price: 850000,
    description: 'Sneakers with soft soles, youthful and dynamic design for all activities.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    name: 'Balo laptop',
    price: 320000,
    description: 'Lightweight waterproof backpack, with shockproof compartment for 15.6 inch laptops.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    name: 'Men's Watch',
    price: 1200000,
    description: 'Genuine leather watch, 3ATM water resistant, elegant and luxurious design.',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    name: 'Fashion Sunglasses',
    price: 250000,
    description: 'UV400 sunglasses, modern style suitable for both men and women.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  }
];
