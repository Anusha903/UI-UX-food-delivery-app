import React, { useEffect, useState } from 'react';
import { ArrowLeft, Phone, MessageSquare, Check, Star } from 'lucide-react';
import { IMAGES } from '../../constants';

interface TrackingProps {
  onBack: () => void;
}

export const TrackingScreen: React.FC<TrackingProps> = ({ onBack }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Simulate progress
    const timer = setInterval(() => {
      setStep(prev => (prev < 3 ? prev + 1 : prev));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { title: "Order Confirmed", time: "10:32 PM", active: true },
    { title: "Preparing Your Food", time: "10:35 PM", active: step >= 1 },
    { title: "On The Way", time: "Your order is near", active: step >= 2 },
    { title: "Delivered", time: "Enjoy your meal!", active: step >= 3 },
  ];

  return (
    <div className="relative flex flex-col h-screen overflow-hidden bg-slate-900">
      {/* Map Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url("${IMAGES.map}")` }}
      />
      
      {/* Top Bar Overlay */}
      <div className="absolute top-0 left-0 right-0 p-4 z-10 flex items-center justify-between">
         <button onClick={onBack} className="bg-white/90 p-2 rounded-full shadow-lg text-slate-900 hover:bg-white transition-colors">
            <ArrowLeft className="w-6 h-6" />
         </button>
         <div className="bg-white/90 px-4 py-2 rounded-full shadow-lg font-bold text-slate-900 text-sm">
            Estimated Arrival: 12 mins
         </div>
         <div className="w-10" />
      </div>

      {/* Bottom Sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-background-dark rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.2)] transform transition-transform duration-500 ease-out z-20 max-h-[80vh] overflow-y-auto">
         <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mt-4 mb-6" />
         
         <div className="px-6 pb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white text-center mb-1">
               {steps[step].title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-center mb-8">
               From The Burger Joint
            </p>

            {/* Courier Info */}
            <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl mb-8 border border-slate-100 dark:border-slate-700">
               <img src={IMAGES.courier} alt="Courier" className="w-14 h-14 rounded-full object-cover border-2 border-white dark:border-slate-600 shadow-sm" />
               <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">Alex Johnson</h3>
                  <div className="flex items-center gap-1 text-slate-500 text-sm">
                     <Star className="w-4 h-4 text-yellow-400 fill-current" />
                     <span>4.9 Rating</span>
                  </div>
               </div>
               <button className="p-3 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5" />
               </button>
               <button className="p-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-white rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                  <MessageSquare className="w-5 h-5" />
               </button>
            </div>

            {/* Timeline */}
            <div className="space-y-0 relative">
               {/* Vertical Line */}
               <div className="absolute left-[1.15rem] top-2 bottom-8 w-0.5 bg-slate-200 dark:bg-slate-700" />
               
               {steps.map((s, index) => (
                  <div key={index} className={`relative flex items-start gap-4 pb-8 last:pb-0 ${s.active ? 'opacity-100' : 'opacity-40'}`}>
                     <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white dark:border-background-dark transition-colors ${
                        s.active ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                     }`}>
                        {index < step ? <Check className="w-5 h-5" /> : (
                            <div className={`w-3 h-3 rounded-full ${s.active ? 'bg-white' : 'bg-slate-400'}`} />
                        )}
                     </div>
                     <div className="pt-1">
                        <h4 className="font-bold text-slate-900 dark:text-white text-lg leading-none mb-1">{s.title}</h4>
                        <p className="text-slate-500 text-sm">{s.time}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};