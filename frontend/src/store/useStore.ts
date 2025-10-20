import { create } from 'zustand';
import { CartItem, Product, ShopState, User } from '@/types';

interface ShopActions {
  addToCart: (product: Product, selectedColor?: string, selectedSize?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setSelectedProduct: (product: Product | null) => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Mars Exploration Rover Model',
    price: 1299,
    description: 'Authentic replica of NASA Mars rover with working components and LED lights',
    image: '/images/mars-rover.jpg',
    category: 'spacecraft',
    featured: true,
    colors: ['metallic-red', 'silver', 'gold'],
    rating: 4.9,
    reviews: 342
  },
  {
    id: '2',
    name: 'Astronaut Helmet Replica',
    price: 899,
    description: 'Museum-quality space helmet with reflective visor and authentic details',
    image: '/images/astronaut-helmet.jpg',
    category: 'equipment',
    featured: true,
    colors: ['white', 'silver', 'gold-visor'],
    rating: 4.8,
    reviews: 156
  },
  {
    id: '3',
    name: 'Meteorite Fragment Collection',
    price: 2499,
    description: 'Genuine meteorite specimens from Mars, Moon, and asteroid belt',
    image: '/images/meteorite.jpg',
    category: 'specimens',
    featured: true,
    colors: ['dark-grey', 'metallic', 'iridescent'],
    rating: 4.9,
    reviews: 89
  },
  {
    id: '4',
    name: 'Galaxy Projection Sphere',
    price: 599,
    description: 'Interactive 3D holographic galaxy projector with 10,000+ stars',
    image: '/images/galaxy-projector.jpg',
    category: 'technology',
    featured: true,
    colors: ['cosmic-blue', 'nebula-purple', 'star-white'],
    rating: 4.7,
    reviews: 278
  },
  {
    id: '5',
    name: 'Saturn Ring Model',
    price: 799,
    description: 'Precision-engineered Saturn with authentic ring system and moons',
    image: '/images/saturn-model.jpg',
    category: 'planets',
    featured: false,
    colors: ['golden', 'ring-silver'],
    rating: 4.8,
    reviews: 124
  },
  {
    id: '6',
    name: 'Space Station Blueprint',
    price: 399,
    description: 'Detailed ISS architectural plans with 3D holographic overlay',
    image: '/images/space-station.jpg',
    category: 'blueprints',
    featured: false,
    colors: ['blueprint-blue', 'technical-white'],
    rating: 4.6,
    reviews: 67
  }
];

export const useStore = create<ShopState & ShopActions>((set, get) => ({
  products: sampleProducts,
  cart: [],
  user: null,
  isCartOpen: false,
  isLoading: false,
  selectedProduct: null,

  addToCart: (product, selectedColor, selectedSize) => {
    const { cart } = get();
    const existingItem = cart.find(
      item => item.product.id === product.id && 
      item.selectedColor === selectedColor && 
      item.selectedSize === selectedSize
    );

    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.product.id === product.id && 
          item.selectedColor === selectedColor && 
          item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      });
    } else {
      set({
        cart: [...cart, { 
          product, 
          quantity: 1, 
          selectedColor, 
          selectedSize 
        }]
      });
    }
  },

  removeFromCart: (productId) => {
    set({
      cart: get().cart.filter(item => item.product.id !== productId)
    });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }

    set({
      cart: get().cart.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    });
  },

  clearCart: () => set({ cart: [] }),

  toggleCart: () => set({ isCartOpen: !get().isCartOpen }),

  setSelectedProduct: (product) => set({ selectedProduct: product }),

  setUser: (user) => set({ user }),

  setLoading: (loading) => set({ isLoading: loading }),
}));