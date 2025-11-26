import React from 'react';
import { MapPin, SlidersHorizontal, Search, Star, Clock, Tag, Utensils, Pizza } from 'lucide-react';
import { Restaurant } from '../../types';
import { CATEGORIES } from '../../constants';

interface HomeProps {
  restaurants: Restaurant[];
  onSelectRestaurant: (r: Restaurant) => void;
  cartCount: number;
  onGoToCart: () => void;
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export const HomeScreen: React.FC<HomeProps> = ({ 
  restaurants, 
  onSelectRestaurant, 
  cartCount,
  onGoToCart,
  selectedCategory,
  onSelectCategory
}) => {
  
  // Icon mapping helper
  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Star': return <Star className="w-5 h-5 fill-current" />;
      case 'Clock': return <Clock className="w-5 h-5" />;
      case 'Tag': return <Tag className="w-5 h-5" />;
      case 'Pizza': return <Pizza className="w-5 h-5" />;
      case 'Utensils': return <Utensils className="w-5 h-5" />;
      default: return <Utensils className="w-5 h-5" />;
    }
  };

  const filteredRestaurants = selectedCategory === 'all' 
    ? restaurants 
    : restaurants.filter(r => r.category.toLowerCase() === selectedCategory || (selectedCategory === 'top-rated' && r.rating >= 4.8));

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-white dark:bg-slate-800 p-2.5 rounded-full shadow-sm text-primary">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Delivering to</span>
              <div className="flex items-center gap-1 cursor-pointer group">
                 <span className="text-slate-900 dark:text-white font-bold truncate text-sm">123 Main St, New York</span>
                 <span className="text-primary text-xs group-hover:translate-x-0.5 transition-transform">▼</span>
              </div>
            </div>
          </div>
          <button className="bg-white dark:bg-slate-800 p-2.5 rounded-full shadow-sm text-slate-900 dark:text-white">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-2">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input 
            type="text" 
            placeholder="Restaurants, food, drinks" 
            className="w-full py-3 pl-11 pr-4 bg-slate-200/50 dark:bg-slate-800/50 border-none rounded-xl text-slate-900 dark:text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="pt-2 pb-6">
        <div className="flex gap-3 px-4 overflow-x-auto hide-scrollbar snap-x">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all snap-start font-medium text-sm ${
                selectedCategory === cat.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700'
              }`}
            >
              {selectedCategory === cat.id && getIcon(cat.icon)}
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Restaurant List */}
      <div className="px-4 space-y-6">
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Featured</h2>
            <button className="text-primary text-sm font-bold">See all</button>
        </div>
        
        {filteredRestaurants.map(restaurant => (
          <div 
            key={restaurant.id} 
            onClick={() => onSelectRestaurant(restaurant)}
            className="group bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-[0.98]"
          >
            <div className="relative aspect-video">
              <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
              {restaurant.isExclusive && (
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  EXCLUSIVE
                </div>
              )}
              {restaurant.isNew && (
                <div className="absolute top-4 left-4 bg-teal-500/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  NEW
                </div>
              )}
               <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                 <Clock className="w-3 h-3" /> {restaurant.deliveryTime}
               </div>
            </div>
            
            <div className="p-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{restaurant.name}</h3>
                <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-lg">
                  <span className="text-xs font-bold text-green-700 dark:text-green-400">{restaurant.rating}</span>
                  <Star className="w-3 h-3 fill-green-700 dark:fill-green-400 text-green-700 dark:text-green-400" />
                </div>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{restaurant.category} • $$</p>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button (Cart) */}
      {cartCount > 0 && (
         <div className="fixed bottom-6 right-6 z-30">
            <button 
                onClick={onGoToCart}
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/40 transition-transform hover:scale-110 active:scale-90"
            >
                <div className="absolute -top-1 -right-1 bg-white text-primary text-xs font-bold h-6 w-6 flex items-center justify-center rounded-full border-2 border-primary">
                    {cartCount}
                </div>
                <Utensils className="w-7 h-7" />
            </button>
         </div>
      )}
    </div>
  );
};