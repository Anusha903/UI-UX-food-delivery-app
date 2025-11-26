import React, { useState, useMemo } from 'react';
import { OnboardingScreen } from './components/screens/Onboarding';
import { HomeScreen } from './components/screens/Home';
import { MenuScreen } from './components/screens/Menu';
import { CartScreen } from './components/screens/Cart';
import { CheckoutScreen } from './components/screens/Checkout';
import { TrackingScreen } from './components/screens/Tracking';
import { Screen, Restaurant, MenuItem, CartItem } from './types';
import { RESTAURANTS } from './constants';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const addToCart = (item: MenuItem, change: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        const newQty = existing.quantity + change;
        if (newQty <= 0) {
          return prev.filter((i) => i.id !== item.id);
        }
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: newQty } : i
        );
      } else if (change > 0) {
        return [...prev, { ...item, quantity: 1 }];
      }
      return prev;
    });
  };

  const clearCart = () => setCart([]);

  const handleRestaurantSelect = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    // Optional: Clear cart if restaurant changes? 
    // For this prototype, we'll keep it simple, but usually apps warn users.
    if (cart.length > 0 && selectedRestaurant && selectedRestaurant.id !== restaurant.id) {
       // Ideally show a modal here. For now, we assume user knows what they are doing or we clear.
       // Let's not clear automatically for better UX in prototype, just let them mix (unrealistic but easier)
       // Or better:
       setCart([]); 
    }
    setCurrentScreen('menu');
  };

  const handleBack = () => {
    const flow: Record<Screen, Screen | null> = {
      'onboarding': null,
      'home': 'onboarding', // Or null if we want to exit
      'menu': 'home',
      'cart': 'menu',
      'checkout': 'cart',
      'tracking': 'home',
    };
    
    const next = flow[currentScreen];
    if (next) setCurrentScreen(next);
  };

  // Render Logic
  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingScreen onFinish={() => setCurrentScreen('home')} />;
      case 'home':
        return (
          <HomeScreen 
            restaurants={RESTAURANTS}
            onSelectRestaurant={handleRestaurantSelect}
            cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
            onGoToCart={() => setCurrentScreen('cart')}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        );
      case 'menu':
        if (!selectedRestaurant) return null;
        return (
          <MenuScreen 
            restaurant={selectedRestaurant} 
            onBack={handleBack}
            cart={cart}
            onUpdateCart={addToCart}
            onViewCart={() => setCurrentScreen('cart')}
          />
        );
      case 'cart':
        return (
          <CartScreen 
            cart={cart} 
            onUpdateCart={addToCart} 
            onBack={handleBack}
            onCheckout={() => setCurrentScreen('checkout')}
          />
        );
      case 'checkout':
        return (
          <CheckoutScreen 
            cart={cart} 
            onBack={handleBack}
            onPlaceOrder={() => {
              clearCart();
              setCurrentScreen('tracking');
            }}
          />
        );
      case 'tracking':
        return <TrackingScreen onBack={() => setCurrentScreen('home')} />;
      default:
        return <OnboardingScreen onFinish={() => setCurrentScreen('home')} />;
    }
  };

  return (
    <div className="mx-auto max-w-md bg-white min-h-screen shadow-2xl overflow-hidden relative">
       {renderScreen()}
    </div>
  );
}