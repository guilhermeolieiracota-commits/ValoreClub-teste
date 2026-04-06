import React from 'react';
import { cn } from '../lib/utils';

// Progress Bar Component
export const ProgressBar = ({ progress }) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-navy-deep/80 backdrop-blur-sm safe-top">
      <div className="container mx-auto px-3 sm:px-4 py-2.5 sm:py-4">
        <div className="relative h-2 sm:h-3 bg-muted rounded-full overflow-hidden border border-gold-premium/30">
          <div
            className="h-full gradient-gold transition-all duration-700 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          </div>
        </div>
        <p className="text-center text-gold-light text-[10px] sm:text-sm mt-1 sm:mt-2 font-sans">
          {progress === 100 ? '\u2728 Completo!' : `${progress}% Concluído`}
        </p>
      </div>
    </div>
  );
};

// Quiz Layout Wrapper
export const QuizLayout = ({ children }) => {
  return (
    <div className="min-h-screen min-h-[100dvh] pt-16 sm:pt-24 pb-6 sm:pb-12 px-2.5 sm:px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-card/50 backdrop-blur-md rounded-xl sm:rounded-2xl border-2 border-gold-premium/40 shadow-elegant p-3.5 sm:p-8 md:p-12 animate-fade-in">
          {children}
        </div>
      </div>
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-gold-premium/30 rounded-full animate-float"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-1 h-1 bg-gold-light/40 rounded-full animate-float"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-gold-premium/20 rounded-full animate-float"
          style={{ animationDelay: '4s' }}
        />
        <div
          className="absolute top-2/3 right-1/3 w-1 h-1 bg-gold-light/30 rounded-full animate-float"
          style={{ animationDelay: '1s' }}
        />
      </div>
    </div>
  );
};

// Styled Button
export const QuizButton = ({ children, variant = 'primary', className, ...props }) => {
  const base =
    'px-5 sm:px-8 py-3.5 sm:py-4 rounded-lg font-sans font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-elegant min-h-[48px] touch-manipulation';
  const variants = {
    primary:
      'gradient-gold text-navy-deep hover:shadow-gold border-2 border-gold-light',
    secondary:
      'bg-card text-gold-premium border-2 border-gold-premium hover:bg-gold-premium hover:text-navy-deep',
  };
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
};

// Navigation Buttons
export const NavButtons = ({ onBack, onNext, nextLabel = 'Avançar', showBack = true }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 pt-5 sm:pt-8">
      {showBack ? (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gold-light hover:text-gold-premium transition-colors order-2 sm:order-1 min-h-[44px] touch-manipulation py-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5"><path d="m15 18-6-6 6-6"/></svg>
          <span className="font-sans text-sm sm:text-base">Voltar</span>
        </button>
      ) : <div />}
      <QuizButton onClick={onNext} className="w-full sm:w-auto order-1 sm:order-2">
        {nextLabel}
      </QuizButton>
    </div>
  );
};
