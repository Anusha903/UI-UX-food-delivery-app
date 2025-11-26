import React from 'react';
import { ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import { CartItem, MenuItem } from '../../types';
import { Button } from '../Button';

interface CartProps {
  cart: CartItem[];
  onUpdateCart: (item: MenuItem, delta: number) => void;
  onBack: () => void;
  onCheckout: () => void;
}

export const CartScreen: React.FC<CartProps> = ({ cart, onUpdateCart, onBack, onCheckout }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 2.50;
  const taxes = subtotal * 0.08;
  const total = subtotal + deliveryFee + taxes;

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft className="w-6 h-6 text-slate-900 dark:text-white" />
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Your Order</h1>
        <div className="w-10" />
      </div>

      <div className="flex-1 px-4 py-6 space-y-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <p>Your cart is empty.</p>
            <button onClick={onBack} className="mt-4 text-primary font-bold">Browse Menu</button>
          </div>
        ) : (
          cart.map(item => (
            <div key={item.id} className="flex items-center gap-4 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-sm">
               <div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${item.image})` }} />
               <div className="flex-1 overflow-hidden">
                 <h3 className="font-bold text-slate-900 dark:text-white truncate">{item.name}</h3>
                 <p className="text-primary font-bold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
               </div>
               <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-700 rounded-lg px-2 py-1.5">
                   <button onClick={() => onUpdateCart(item, -1)} className="p-1 hover:text-primary"><Minus className="w-4 h-4" /></button>
                   <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                   <button onClick={() => onUpdateCart(item, 1)} className="p-1 hover:text-primary"><Plus className="w-4 h-4" /></button>
               </div>
            </div>
          ))
        )}

        {cart.length > 0 && (
          <>
            <div className="mt-8 bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm space-y-4">
               <div className="flex gap-2">
                  <input type="text" placeholder="Promo code" className="flex-1 bg-slate-100 dark:bg-slate-700 border-none rounded-xl px-4 text-sm" />
                  <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-3 rounded-xl font-bold text-sm">Apply</button>
               </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
               <h2 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">Summary</h2>
               <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
               </div>
               <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
               </div>
               <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Taxes</span>
                  <span>${taxes.toFixed(2)}</span>
               </div>
               <div className="border-t border-dashed border-slate-200 dark:border-slate-700 my-2 pt-2 flex justify-between items-center">
                  <span className="font-bold text-xl text-slate-900 dark:text-white">Total</span>
                  <span className="font-extrabold text-2xl text-primary">${total.toFixed(2)}</span>
               </div>
            </div>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="sticky bottom-0 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 border-t border-slate-200 dark:border-slate-800">
           <Button fullWidth onClick={onCheckout}>
             Proceed to Checkout
           </Button>
        </div>
      )}
    </div>
  );
};