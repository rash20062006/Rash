export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'men' | 'women' | 'accessories';
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}
