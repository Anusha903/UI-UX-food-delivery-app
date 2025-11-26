import React from 'react';
import { IMAGES } from '../../constants';
import { Button } from '../Button';

interface OnboardingProps {
  onFinish: () => void;
}

export const OnboardingScreen: React.FC<OnboardingProps> = ({ onFinish }) => {
  return (
    <div className="flex flex-col h-full min-h-screen justify-between p-6 bg-background-light dark:bg-background-dark">
      <div className="flex justify-end pt-2">
        <button 
          onClick={onFinish}
          className="text-slate-900 dark:text-white/80 font-bold text-sm"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center gap-8">
        <div 
          className="w-full aspect-[4/5] max-h-[50vh] rounded-[2rem] bg-cover bg-center shadow-2xl relative overflow-hidden"
          style={{ backgroundImage: `url("${IMAGES.onboarding}")` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
        </div>
        
        <div className="text-center space-y-3">
          <h1 className="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight">
            Welcome to Yum!
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed max-w-xs mx-auto">
            Discover and order from thousands of local restaurants right at your fingertips.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-6 pb-6 pt-10">
        <div className="flex justify-center gap-3">
          <div className="h-2 w-6 rounded-full bg-primary" />
          <div className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700" />
        </div>
        
        <Button onClick={onFinish} fullWidth>
          Next
        </Button>
      </div>
    </div>
  );
};