import React, { useState } from 'react';
import { ArrowLeft, CreditCard, MapPin, ChevronRight, Clock } from 'lucide-react';
import { CartItem } from '../../types';
import { Button } from '../Button';

interface CheckoutProps {
  cart: CartItem[];
  onBack: () => void;
  onPlaceOrder: () => void;
}

export const CheckoutScreen: React.FC<CheckoutProps> = ({ cart, onBack, onPlaceOrder }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + 2.50 + (subtotal * 0.08);

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPlaceOrder();
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft className="w-6 h-6 text-slate-900 dark:text-white" />
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Checkout</h1>
        <div className="w-10" />
      </div>

      <div className="flex-1 px-4 py-4 space-y-6 pb-32">
        {/* Delivery Address */}
        <div>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Deliver to</h2>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm flex items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
             <div className="bg-primary/10 text-primary p-3 rounded-full">
                <MapPin className="w-6 h-6" />
             </div>
             <div className="flex-1">
                <p className="font-bold text-slate-900 dark:text-white">Home</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">123 Main Street, New York, NY</p>
             </div>
             <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>
        </div>

        {/* Delivery Time */}
        <div>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Delivery Time</h2>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm flex items-center gap-4">
             <div className="bg-orange-100 text-orange-500 p-3 rounded-full">
                <Clock className="w-6 h-6" />
             </div>
             <div className="flex-1">
                <p className="font-bold text-slate-900 dark:text-white">Priority Delivery</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">20-30 mins</p>
             </div>
             <div className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                Selected
             </div>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Payment</h2>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm flex items-center gap-4 cursor-pointer">
             <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-full">
                <CreditCard className="w-6 h-6 text-slate-900 dark:text-white" />
             </div>
             <div className="flex-1">
                <p className="font-bold text-slate-900 dark:text-white">Visa ending in 4242</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Expires 12/25</p>
             </div>
             <button className="text-primary font-bold text-sm">Change</button>
          </div>
        </div>

        {/* Order Summary Preview */}
        <div>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Summary</h2>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
             {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                   <div className="flex items-center gap-2">
                      <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-xs font-bold">{item.quantity}x</span>
                      <span className="text-slate-700 dark:text-slate-300">{item.name}</span>
                   </div>
                   <span className="font-medium text-slate-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
             ))}
             <div className="border-t border-slate-100 dark:border-slate-700 pt-2 flex justify-between font-bold text-slate-900 dark:text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
             </div>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 border-t border-slate-200 dark:border-slate-800">
         <div className="flex items-center justify-between mb-4 px-2">
            <span className="text-slate-500 dark:text-slate-400">Total to pay</span>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">${total.toFixed(2)}</span>
         </div>
         <Button fullWidth onClick={handlePlaceOrder} disabled={isProcessing}>
           {isProcessing ? 'Processing...' : 'Place Order'}
         </Button>
      </div>
    </div>
  );
};