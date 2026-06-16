export type Screen =
  | 'splash'
  | 'onboarding-1'
  | 'onboarding-2'
  | 'onboarding-3'
  | 'login'
  | 'signup'
  | 'otp'
  | 'home'
  | 'search'
  | 'categories'
  | 'restaurant-list'
  | 'restaurant-detail'
  | 'food-menu'
  | 'food-detail'
  | 'add-to-cart'
  | 'cart'
  | 'delivery-address'
  | 'apply-coupon'
  | 'payment'
  | 'order-review'
  | 'order-confirmation'
  | 'live-tracking'
  | 'order-history'
  | 'favorites'
  | 'notifications'
  | 'profile'
  | 'settings'
  | 'help-support'
  | 'logout-confirm';

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  totalRatings: number;
  time: string;
  distance: string;
  priceRange: string;
  image: string;
  offer?: string;
  isFavorite?: boolean;
  isOpen: boolean;
  tags: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  isBestSeller?: boolean;
  isSpicy?: boolean;
  rating?: number;
  calories?: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface AppContext {
  cart: CartItem[];
  favorites: string[];
  selectedRestaurant?: Restaurant;
  selectedMenuItem?: MenuItem;
}

export interface NavContext {
  navigate: (screen: Screen, params?: Record<string, unknown>) => void;
  goBack: () => void;
  currentScreen: Screen;
  params: Record<string, unknown>;
}
