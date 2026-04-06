import React, { useState, useEffect } from 'react';
import { QuizLayout, QuizButton, NavButtons } from '../components/QuizComponents';
import { ASSETS, FEEDBACK_IMAGES, QUIZ_OPTIONS_STEP11, INCLUDED_FEATURES, NOTIFICATION_NAMES } from '../data/mock';
import { toast } from 'sonner';

// Step 9 - Existing Videos
export const Step9 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center space-y-2">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Você pode colocar sua Influencer{' '}
            <span className="text-gold-premium">dentro de vídeos que já existem</span>.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-sans">
            Com apenas dois cliques e usando uma ferramenta gratuita.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          <div>
            <video src={ASSETS.videoOriginal} autoPlay loop muted playsInline className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
            <p className="text-center text-muted-foreground/70 font-sans mt-1 text-xs sm:text-sm">Original</p>
          </div>
          <div>
            <video src={ASSETS.videoModelo} autoPlay loop muted playsInline className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
            <p className="text-center text-muted-foreground/70 font-sans mt-1 text-xs sm:text-sm">Modelo</p>
          </div>
        </div>
        <p className="text-center text-sm sm:text-base text-green-400 font-sans font-semibold">
          Perfeito para criar conteúdos virais e chamar atenção rapidamente.
        </p>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Eu entendi, vamos seguir" />
      </div>
    </QuizLayout>
  );
};

// Step 10 - ComfyUI Advanced
export const Step10 = ({ onNext, onBack }) => {
  const [muted, setMuted] = useState(true);
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center space-y-2">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            No nível avançado, você desbloqueia o poder{' '}
            <span className="text-gold-premium">da criação com fluxos inteligentes</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground font-sans">
            Ferramentas gratuitas e pagas para usar fluxos inteligentes.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-4 flex-1">
          <div className="relative">
            <video src={ASSETS.videoComfyVertical} autoPlay loop muted={!muted ? false : true} playsInline className="w-full rounded-lg border border-gold-premium/50 shadow-elegant aspect-[9/16] object-cover" />
            <button
              onClick={() => setMuted(!muted)}
              className="absolute bottom-2 right-2 p-2 rounded-full bg-navy-deep/70 backdrop-blur-sm border border-gold-premium/50 text-gold-premium active:bg-navy-deep/90 transition-all touch-manipulation"
            >
              {muted ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>
              )}
            </button>
          </div>
          <video src={ASSETS.videoComfyHorizontal} autoPlay loop muted playsInline className="w-full rounded-lg border border-gold-premium/50 shadow-elegant aspect-video object-cover self-center" />
        </div>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Vamos seguir" />
      </div>
    </QuizLayout>
  );
};

// Step 11 - Quiz Question
export const Step11 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Qual é a <span className="text-gold-premium">principal utilidade</span> que você quer para sua Influencer IA?
          </h1>
        </div>
        <div className="space-y-3 flex-1 flex flex-col justify-center">
          {QUIZ_OPTIONS_STEP11.map((option, idx) => (
            <button
              key={idx}
              onClick={onNext}
              className="w-full p-4 bg-card/60 border-2 border-gold-premium/20 rounded-xl active:border-gold-premium active:bg-gold-premium/10 transition-all text-left touch-manipulation min-h-[56px]"
            >
              <span className="text-sm sm:text-base font-sans text-foreground">
                {option}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-auto pt-3">
          <button
            onClick={onBack}
            className="w-full flex items-center justify-center gap-2 text-gold-light/70 active:text-gold-premium transition-colors min-h-[44px] touch-manipulation py-2 text-sm font-sans"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Voltar
          </button>
        </div>
      </div>
    </QuizLayout>
  );
};

// Step 12 - CTA
export const Step12 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-6 flex-1 flex flex-col justify-center text-center">
        <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
          E se eu te mostrasse todo o processo{' '}
          <span className="text-gold-premium">passo a passo</span>, mesmo que você nunca tenha usado IA?
        </h1>
        <p className="text-sm sm:text-lg text-muted-foreground font-sans">
          Incluindo ferramentas gratuitas para você começar ainda hoje.
        </p>
        <div className="space-y-3 pt-4">
          <QuizButton onClick={onNext}>Sim, eu quero aprender isso</QuizButton>
          <QuizButton onClick={onNext} variant="secondary">Agora não</QuizButton>
        </div>
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-2 text-gold-light/70 active:text-gold-premium transition-colors min-h-[44px] touch-manipulation py-2 text-sm font-sans mx-auto"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Voltar
        </button>
      </div>
    </QuizLayout>
  );
};

// Step 13 - Access Unlocked
export const Step13 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-6 flex-1 flex flex-col justify-center">
        <div className="bg-green-500/10 border-2 border-green-500 rounded-xl p-5 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 sm:w-14 sm:h-14 text-green-500 mx-auto mb-3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
          <h2 className="text-lg sm:text-xl font-bold text-green-500 font-sans">
            Acesso liberado ao Influencer Academy!
          </h2>
        </div>
        <div className="text-center space-y-3">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Seu treinamento estará disponível na{' '}
            <span className="text-gold-premium">próxima página</span>.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-sans">
            Você vai aprender tudo: criação das Influencers, prompts profissionais, vídeos realistas, UGC, anúncios, cenários, roupas, deepfake e como monetizar isso rapidamente.
          </p>
        </div>
        <div className="mt-auto space-y-3 pt-4">
          <QuizButton onClick={onNext}>Acessar agora</QuizButton>
          <button
            onClick={onBack}
            className="w-full flex items-center justify-center gap-2 text-gold-light/70 active:text-gold-premium transition-colors min-h-[44px] touch-manipulation py-2 text-sm font-sans"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Voltar
          </button>
        </div>
      </div>
    </QuizLayout>
  );
};

// Loading Screen
export const LoadingScreen = ({ onNext }) => {
  useEffect(() => {
    const timer = setTimeout(() => onNext(), 3000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <QuizLayout>
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <div className="relative">
          <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-gold-premium/30 border-t-gold-premium rounded-full animate-spin" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-foreground text-center">
          Preparando seu acesso<span className="animate-pulse">...</span>
        </h1>
      </div>
    </QuizLayout>
  );
};

// Final Sales Page
export const FinalPage = ({ onBack }) => {
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const name = NOTIFICATION_NAMES[Math.floor(Math.random() * NOTIFICATION_NAMES.length)];
      toast.success(`${name} acabou de garantir acesso!`, { duration: 3000 });
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <QuizLayout>
      <div className="space-y-6 pb-4">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-xl sm:text-3xl font-bold text-foreground leading-tight">
            Acesso completo com{' '}
            <span className="text-gold-premium">bônus por tempo limitado</span>!
          </h1>
          <p className="text-base sm:text-xl text-gold-light font-sans font-semibold">
            Influencer Academy + Comunidade + Suporte Premium
          </p>
        </div>

        {/* Logo */}
        <div className="flex justify-center">
          <img src={ASSETS.logo} alt="Influencer Academy" className="w-28 sm:w-40 animate-fade-in drop-shadow-2xl" />
        </div>

        {/* Features List */}
        <div className="bg-card/60 border-2 border-gold-premium/50 rounded-xl p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-bold text-gold-premium mb-3 text-center font-sans">
            O que está incluído:
          </h2>
          <ul className="space-y-2.5">
            {INCLUDED_FEATURES.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm sm:text-base text-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0 mt-0.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                <span className="font-sans">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Feedback Images */}
        <div>
          <h2 className="text-base sm:text-lg font-bold text-gold-premium mb-3 text-center font-sans">
            Resultados reais dos nossos alunos:
          </h2>
          <div className="columns-2 gap-2 space-y-2">
            {FEEDBACK_IMAGES.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedFeedback(selectedFeedback === idx ? null : idx)}
                className="break-inside-avoid rounded-lg overflow-hidden border border-gold-premium/20 shadow-lg touch-manipulation active:opacity-80 transition-opacity"
              >
                <img src={img} alt={`Resultado ${idx + 1}`} className="w-full h-auto object-cover" loading="lazy" />
              </div>
            ))}
          </div>
          {selectedFeedback !== null && (
            <div
              className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
              onClick={() => setSelectedFeedback(null)}
            >
              <img
                src={FEEDBACK_IMAGES[selectedFeedback]}
                alt={`Resultado ${selectedFeedback + 1}`}
                className="max-w-full max-h-[80vh] rounded-xl border-2 border-gold-premium shadow-gold animate-scale-in object-contain"
              />
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="space-y-3">
          <QuizButton onClick={() => {}}>
            Desbloquear acesso ao Influencer Academy
          </QuizButton>
          <div className="bg-green-500/10 border border-green-500/50 rounded-xl p-3 text-center">
            <p className="text-green-500 font-sans text-xs sm:text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline w-3.5 h-3.5 mr-1"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
              Garantia de 7 dias para testar tudo sem risco
            </p>
          </div>
        </div>

        {/* Back */}
        <button
          onClick={onBack}
          className="w-full flex items-center justify-center gap-2 text-gold-light/70 active:text-gold-premium transition-colors min-h-[44px] touch-manipulation py-2 text-sm font-sans"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Voltar
        </button>
      </div>
    </QuizLayout>
  );
};
