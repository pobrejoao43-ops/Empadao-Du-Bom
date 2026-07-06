export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'grandes' | 'medios' | 'empadas';
  weight: string;
  image: string;
  flavor: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: 'grandes' | 'medios' | 'empadas';
  title: string;
  subtitle?: string;
  weightInfo: string;
}
