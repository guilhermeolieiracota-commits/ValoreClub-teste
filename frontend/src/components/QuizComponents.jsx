import React from 'react';
import { cn } from '../lib/utils';

// Progress Bar Component
export const ProgressBar = ({ progress, totalSteps, currentStep }) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-navy-deep/90 backdrop-blur-md safe-top">
      <div className="w-full px-4 py-2 sm:py-3">
        <div className="relative h-1.5 sm:h-2.5 bg-muted/50 rounded-full overflow-hidden">
          <div
            className="h-full gradient-gold transition-all duration-700 ease-out relative rounded-full"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          </div>
        </div>
        <div className="flex justify-between items-center mt-1">
          <p className="text-gold-light/70 text-[10px] sm:text-xs font-sans">
            {currentStep !== undefined ? `${currentStep} de ${totalSteps}` : ''}
          </p>
          <p className="text-gold-light text-[10px] sm:text-xs font-sans">
            {progress === 100 ? '\u2728 Completo!' : `${progress}%`}
          </p>
        </div>
      </div>
    </div>
  );
};

// Quiz Layout Wrapper — full-screen app feel
export const QuizLayout = ({ children, noPadding }) => {
  return (
    <div className="min-h-[100dvh] pt-12 sm:pt-14 pb-4 sm:pb-8 px-0 sm:px-3 flex flex-col">
      <div className="flex-1 w-full max-w-2xl mx-auto flex flex-col">
        <div className={cn(
          "flex-1 bg-card/40 backdrop-blur-md sm:rounded-2xl border-0 sm:border-2 sm:border-gold-premium/30 shadow-elegant flex flex-col",
          noPadding ? '' : 'p-4 sm:p-8'
        )}>
          {children}
        </div>
      </div>
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-gold-premium/20 rounded-full animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-gold-light/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-gold-premium/15 rounded-full animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute top-2/3 right-1/3 w-1 h-1 bg-gold-light/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
};

// Styled Button — large touch targets
export const QuizButton = ({ children, variant = 'primary', className, ...props }) => {
  const base = 'w-full px-6 py-4 rounded-xl font-sans font-bold text-base sm:text-lg transition-all duration-300 transform active:scale-[0.97] shadow-elegant min-h-[52px] touch-manipulation';
  const variants = {
    primary: 'gradient-gold text-navy-deep border-2 border-gold-light/50',
    secondary: 'bg-card/80 text-gold-premium border-2 border-gold-premium/60 active:bg-gold-premium/20',
  };
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
};

// Navigation Buttons — app-style bottom bar
export const NavButtons = ({ onBack, onNext, nextLabel = 'Avançar', showBack = true }) => {
  return (
    <div className="mt-auto pt-5 space-y-3">
      <QuizButton onClick={onNext}>
        {nextLabel}
      </QuizButton>
      {showBack && (
        <button
          onClick={onBack}
          className="w-full flex items-center justify-center gap-2 text-gold-light/70 active:text-gold-premium transition-colors min-h-[44px] touch-manipulation py-2 text-sm font-sans"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Voltar
        </button>
      )}
    </div>
  );
};
