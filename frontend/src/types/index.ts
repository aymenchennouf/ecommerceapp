export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  model?: string;
  category: string;
  featured?: boolean;
  colors?: string[];
  sizes?: string[];
  rating?: number;
  reviews?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface ShopState {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  isCartOpen: boolean;
  isLoading: boolean;
  selectedProduct: Product | null;
}

export type ProductFilter = {
  category?: string;
  priceRange?: [number, number];
  colors?: string[];
  sizes?: string[];
  rating?: number;
}