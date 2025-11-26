export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  deliveryTime: string;
  image: string;
  isNew?: boolean;
  isExclusive?: boolean;
  menu: MenuItem[];
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Screen = 'onboarding' | 'home' | 'menu' | 'cart' | 'checkout' | 'tracking';

export interface UserLocation {
  address: string;
  name: string;
}

export interface PromoCode {
  code: string;
  discount: number;
}