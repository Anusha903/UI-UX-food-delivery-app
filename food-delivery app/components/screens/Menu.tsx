import React, { useState } from 'react';
import { ArrowLeft, Search, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Restaurant, MenuItem, CartItem } from '../../types';

interface MenuProps {
  restaurant: Restaurant;
  onBack: () => void;
  cart: CartItem[];
  onUpdateCart: (item: MenuItem, delta: number) => void;
  onViewCart: () => void;
}

export const MenuScreen: React.FC<MenuProps> = ({ 
  restaurant, 
  onBack, 
  cart, 
  onUpdateCart,
  onViewCart 
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('Main Courses');

  // Extract unique categories
  const categories = Array.from(new Set(restaurant.menu.map(m => m.categoryId)));
  
  // Basic grouping
  const groupedMenu = categories.reduce((acc, cat) => {
    const categoryName = cat as string;
    acc[categoryName] = restaurant.menu.filter(m => m.categoryId === categoryName);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const getCartQuantity = (itemId: string) => {
    return cart.find(i => i.id === itemId)?.quantity || 0;
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md shadow-sm">
        <div className="flex items-center justify-between p-4">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-[200px]">{restaurant.name}</h1>
          <button className="p-2 -mr-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors">
            <Search className="w-6 h-6" />
          </button>
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto hide-scrollbar">
          {categories.map(cat => (
             <button
                key={cat as string}
                onClick={() => setActiveCategory(cat as string)}
                className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                  activeCategory === cat 
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' 
                  : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
             >
                {cat as string}
             </button>
          ))}
        </div>
      </div>

      {/* Menu List */}
      <div className="flex-1 px-4 py-6 space-y-8 pb-32">
        {Object.entries(groupedMenu).map(([category, items]) => (
          <div key={category} id={category}>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-4">{category}</h2>
            <div className="space-y-4">
              {items.map(item => {
                const qty = getCartQuantity(item.id);
                return (
                  <div key={item.id} className="flex gap-4 p-4 bg-white dark:bg-slate-800/50 rounded-2xl shadow-sm border border-transparent hover:border-slate-100 dark:hover:border-slate-700 transition-colors">
                     <div 
                       className="w-24 h-24 rounded-xl bg-cover bg-center shrink-0"
                       style={{ backgroundImage: `url(${item.image})` }}
                     />
                     <div className="flex-1 flex flex-col justify-between">
                       <div>
                          <h3 className="font-bold text-slate-900 dark:text-white line-clamp-1">{item.name}</h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">{item.description}</p>
                       </div>
                       <div className="flex items-center justify-between mt-3">
                          <span className="font-bold text-lg text-slate-900 dark:text-white">${item.price.toFixed(2)}</span>
                          
                          {qty === 0 ? (
                            <button 
                              onClick={() => onUpdateCart(item, 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-700 text-primary hover:bg-primary hover:text-white transition-colors"
                            >
                              <Plus className="w-5 h-5" />
                            </button>
                          ) : (
                            <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-700 rounded-full px-2 py-1">
                               <button onClick={() => onUpdateCart(item, -1)} className="p-1 hover:text-primary"><Minus className="w-4 h-4" /></button>
                               <span className="text-sm font-bold w-4 text-center">{qty}</span>
                               <button onClick={() => onUpdateCart(item, 1)} className="p-1 hover:text-primary"><Plus className="w-4 h-4" /></button>
                            </div>
                          )}
                       </div>
                     </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Floating Cart Button */}
      {cartItemCount > 0 && (
         <div className="fixed bottom-6 left-0 right-0 px-6 z-40">
           <button 
             onClick={onViewCart}
             className="w-full bg-primary text-white h-16 rounded-2xl flex items-center justify-between px-6 shadow-lg shadow-primary/30 hover:bg-red-600 transition-all active:scale-[0.98]"
           >
              <div className="flex items-center gap-3">
                 <div className="bg-white/20 px-3 py-1 rounded-lg font-bold">
                    {cartItemCount}
                 </div>
                 <span className="font-bold text-lg">View Cart</span>
              </div>
              <span className="font-extrabold text-xl">${cartTotal.toFixed(2)}</span>
           </button>
         </div>
      )}
    </div>
  );
};