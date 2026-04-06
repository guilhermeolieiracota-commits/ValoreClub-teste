import React, { useState, useRef, useEffect } from 'react';
import { QuizLayout, QuizButton, NavButtons } from '../components/QuizComponents';
import { ASSETS } from '../data/mock';

// Step 1 - Home / Welcome
export const HomePage = ({ onNext }) => {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    const attemptPlay = () => {
      if (!v.paused) return;
      v.muted = true;
      v.play().catch(() => {});
    };

    attemptPlay();
    v.addEventListener('loadeddata', attemptPlay);
    v.addEventListener('canplay', attemptPlay);
    v.addEventListener('canplaythrough', attemptPlay);

    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      attemptPlay();
      if (!v.paused || attempts > 20) clearInterval(interval);
    }, 500);

    const userGesture = () => {
      attemptPlay();
      document.removeEventListener('touchstart', userGesture);
      document.removeEventListener('click', userGesture);
    };
    document.addEventListener('touchstart', userGesture, { once: true, passive: true });
    document.addEventListener('click', userGesture, { once: true });

    return () => {
      clearInterval(interval);
      v.removeEventListener('loadeddata', attemptPlay);
      v.removeEventListener('canplay', attemptPlay);
      v.removeEventListener('canplaythrough', attemptPlay);
      document.removeEventListener('touchstart', userGesture);
      document.removeEventListener('click', userGesture);
    };
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (v) {
      const next = !isMuted;
      v.muted = next;
      setIsMuted(next);
      if (v.paused) v.play().catch(() => {});
    }
  };

  return (
    <QuizLayout>
      <div className="text-center space-y-5 flex-1 flex flex-col justify-center">
        <div className="flex justify-center">
          <img src={ASSETS.logo} alt="Influencer Academy Logo" className="w-20 sm:w-32 animate-fade-in drop-shadow-2xl" />
        </div>
        <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight px-1">
          Existe um jeito novo de criar conteúdo, escalar marca e faturar{' '}
          <span className="text-gold-premium">sem aparecer</span>.
        </h1>
        <div className="flex justify-center">
          <div className="relative w-full max-w-[240px] sm:max-w-sm aspect-[9/16] rounded-xl overflow-hidden border-2 border-gold-premium/60 shadow-elegant">
            <video
              ref={videoRef}
              src={ASSETS.heroVideo}
              autoPlay loop muted playsInline preload="auto"
              className="w-full h-full object-cover"
            />
            <button
              onClick={toggleMute}
              className="absolute bottom-3 right-3 p-2.5 rounded-full bg-navy-deep/80 border border-gold-premium/50 text-gold-premium active:bg-navy-deep transition-all backdrop-blur-sm touch-manipulation"
            >
              {isMuted ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>
              )}
            </button>
          </div>
        </div>
        <p className="text-sm sm:text-lg text-muted-foreground font-sans px-2">
          Aprenda a criar modelos de IA ultra-realistas com 100% de consistência, escale seus conteúdos e venda todos os dias
        </p>
        <p className="text-sm sm:text-lg text-gold-light font-sans font-semibold">
          ESCOLHA O BOTÃO PARA CONTINUAR
        </p>
        <div className="space-y-3 pt-2">
          <QuizButton onClick={onNext}>Sou homem</QuizButton>
          <QuizButton onClick={onNext} variant="secondary">Sou mulher</QuizButton>
        </div>
      </div>
    </QuizLayout>
  );
};

// Step 2 - AI Influencers Intro
export const Step2 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Com apenas alguns cliques, eu vou te mostrar tudo o que já é possível fazer com a nova tendência que está explodindo em 2026 lá fora: as{' '}
            <span className="text-gold-premium">influencers de IA</span>.
          </h1>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <img src={ASSETS.influencerEmily} alt="Emily Pellegrini" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
          <img src={ASSETS.influencerFiona} alt="Fiona Pellegrini" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
          <img src={ASSETS.influencerEva} alt="Eva Delonne" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
        </div>
        <p className="text-center text-sm sm:text-base text-gold-light font-sans">
          Clique no botão abaixo e descubra tudo em menos de 2 minutos.
        </p>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Avançar" />
      </div>
    </QuizLayout>
  );
};

// Step 3 - Infinite Photos
export const Step3 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center space-y-2">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Uma única influenciadora…{' '}
            <span className="text-gold-premium">infinitas fotos com o mesmo rosto</span>.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-sans">
            Troque cenário, roupa, pose ou estilo — ela continua exatamente igual.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <img src={ASSETS.influencerBusinessCar} alt="Ambiente profissional" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
          <img src={ASSETS.influencerBeach} alt="Na praia" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
          <img src={ASSETS.influencerSelfie} alt="Selfie" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
        </div>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Quero ver o próximo passo" />
      </div>
    </QuizLayout>
  );
};

// Step 4 - Realism
export const Step4 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            E o nível de realismo chega a um ponto que parece{' '}
            <span className="text-gold-premium">fotografia profissional</span>.
          </h1>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <img src={ASSETS.influencerRealismo} alt="Realismo IA" className="w-full max-w-[280px] sm:max-w-sm rounded-xl border-2 border-gold-premium/50 shadow-elegant" />
        </div>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Impressionante… continuar" />
      </div>
    </QuizLayout>
  );
};

// Step 5 - Product Presentation
export const Step5 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center space-y-2">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Sua Influencer IA também pode{' '}
            <span className="text-gold-premium">apresentar produtos reais</span>.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-sans">
            Perfeito para quem vende online, faz UGC ou quer criar anúncios sem modelos reais.
          </p>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <img src={ASSETS.influencerProduct} alt="Produto real" className="w-full max-w-[280px] sm:max-w-sm rounded-xl border-2 border-gold-premium/50 shadow-elegant" />
        </div>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Quero ver isso em vídeo" />
      </div>
    </QuizLayout>
  );
};

// Step 6 - Image to Video
export const Step6 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center space-y-2">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            A imagem vira vídeo.{' '}
            <span className="text-gold-premium">Sua Influencer ganha movimento</span>.
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground font-sans">
            Vídeo reduzido para carregar rápido — dentro do método você gera em qualidade alta.
          </p>
        </div>
        <div className="flex-1 flex items-center">
          <video src={ASSETS.videoCrea} controls autoPlay loop muted playsInline className="w-full rounded-xl border-2 border-gold-premium/50 shadow-elegant" />
        </div>
        <p className="text-center text-sm sm:text-base text-gold-light font-sans">
          É como ter uma criadora de conteúdo profissional 24h por dia.
        </p>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Próxima transformação" />
      </div>
    </QuizLayout>
  );
};

// Step 7 - Fashion Collections
export const Step7 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Se você vende roupas, pode montar{' '}
            <span className="text-gold-premium">coleções inteiras</span> com a sua Influencer IA.
          </h1>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <img src={ASSETS.colecao1} alt="Coleção 1" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
          <img src={ASSETS.colecao2} alt="Coleção 2" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
          <img src={ASSETS.colecao3} alt="Coleção 3" className="w-full rounded-lg border border-gold-premium/50 shadow-elegant" />
        </div>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Continuar" />
      </div>
    </QuizLayout>
  );
};

// Step 8 - Video Transformation
export const Step8 = ({ onNext, onBack }) => {
  return (
    <QuizLayout>
      <div className="space-y-5 flex-1 flex flex-col">
        <div className="text-center">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">
            Crie várias cenas, troque looks e{' '}
            <span className="text-gold-premium">transforme tudo em vídeo</span>.
          </h1>
        </div>
        <div className="flex-1 flex items-center">
          <video src={ASSETS.videoMovimento} autoPlay loop muted playsInline className="w-full rounded-xl border-2 border-gold-premium/50 shadow-elegant" />
        </div>
        <p className="text-center text-sm sm:text-base text-muted-foreground font-sans">
          Mas antes de avançar, quero te mostrar algo ainda mais forte:
        </p>
        <NavButtons onBack={onBack} onNext={onNext} nextLabel="Quero ver" />
      </div>
    </QuizLayout>
  );
};
