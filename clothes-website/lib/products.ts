import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic White T-Shirt',
    price: 29.99,
    category: 'men',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23f8f9fa" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23495057"%3EWhite T-Shirt%3C/text%3E%3C/svg%3E',
    description: 'Premium cotton t-shirt with a classic fit. Perfect for everyday wear.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Gray']
  },
  {
    id: '2',
    name: 'Slim Fit Jeans',
    price: 79.99,
    category: 'men',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%232c3e50" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ecf0f1"%3ESlim Jeans%3C/text%3E%3C/svg%3E',
    description: 'Modern slim fit jeans with stretch denim for comfort and style.',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Dark Blue', 'Light Blue', 'Black']
  },
  {
    id: '3',
    name: 'Leather Jacket',
    price: 249.99,
    category: 'men',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23000000" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ffffff"%3ELeather Jacket%3C/text%3E%3C/svg%3E',
    description: 'Genuine leather jacket with a timeless design. Built to last.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Brown']
  },
  {
    id: '4',
    name: 'Floral Summer Dress',
    price: 89.99,
    category: 'women',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23ffeaa7" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23636e72"%3EFloral Dress%3C/text%3E%3C/svg%3E',
    description: 'Light and breezy summer dress with beautiful floral patterns.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Yellow', 'Pink', 'Blue']
  },
  {
    id: '5',
    name: 'Elegant Blazer',
    price: 159.99,
    category: 'women',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23e17055" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ffffff"%3EElegant Blazer%3C/text%3E%3C/svg%3E',
    description: 'Professional blazer perfect for office wear or special occasions.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Terracotta', 'Navy', 'Black']
  },
  {
    id: '6',
    name: 'High-Waist Trousers',
    price: 69.99,
    category: 'women',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23dfe6e9" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%232d3436"%3ETrousers%3C/text%3E%3C/svg%3E',
    description: 'Comfortable high-waist trousers with a modern tailored fit.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Black', 'Gray']
  },
  {
    id: '7',
    name: 'Silk Scarf',
    price: 39.99,
    category: 'accessories',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23fd79a8" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ffffff"%3ESilk Scarf%3C/text%3E%3C/svg%3E',
    description: 'Luxurious silk scarf with elegant patterns. Versatile accessory.',
    sizes: ['One Size'],
    colors: ['Pink', 'Blue', 'Red', 'Gold']
  },
  {
    id: '8',
    name: 'Leather Belt',
    price: 49.99,
    category: 'accessories',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%238b4513" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ffffff"%3ELeather Belt%3C/text%3E%3C/svg%3E',
    description: 'Premium leather belt with classic buckle. Essential wardrobe item.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Brown', 'Black']
  },
  {
    id: '9',
    name: 'Designer Sunglasses',
    price: 129.99,
    category: 'accessories',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%2334495e" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ecf0f1"%3ESunglasses%3C/text%3E%3C/svg%3E',
    description: 'Stylish sunglasses with UV protection. Perfect for any season.',
    sizes: ['One Size'],
    colors: ['Black', 'Tortoise', 'Gold']
  },
  {
    id: '10',
    name: 'Casual Hoodie',
    price: 59.99,
    category: 'men',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%2395a5a6" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ffffff"%3ECasual Hoodie%3C/text%3E%3C/svg%3E',
    description: 'Comfortable cotton hoodie perfect for casual outings.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gray', 'Black', 'Navy']
  },
  {
    id: '11',
    name: 'Knit Sweater',
    price: 79.99,
    category: 'women',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23fab1a0" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ffffff"%3EKnit Sweater%3C/text%3E%3C/svg%3E',
    description: 'Cozy knit sweater perfect for cooler weather.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Peach', 'Cream', 'Burgundy']
  },
  {
    id: '12',
    name: 'Canvas Tote Bag',
    price: 34.99,
    category: 'accessories',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23f1c40f" width="400" height="500"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23ffffff"%3ETote Bag%3C/text%3E%3C/svg%3E',
    description: 'Durable canvas tote bag for everyday use. Eco-friendly choice.',
    sizes: ['One Size'],
    colors: ['Yellow', 'Natural', 'Black']
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};
