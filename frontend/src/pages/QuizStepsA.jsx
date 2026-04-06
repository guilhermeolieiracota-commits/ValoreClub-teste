import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProgressBar, QuizLayout, QuizButton, NavButtons } from '../components/QuizComponents';
import { ASSETS } from '../data/mock';

// Step 1 - Home / Welcome
export const HomePage = () => {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  // Force autoplay: React has a known issue where the muted JSX prop
  // doesn't always map to the DOM property. We set it imperatively.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Force muted on the DOM element (React bug workaround)
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    const attemptPlay = () => {
      if (!v.paused) return; // already playing
      v.muted = true;
      v.play().catch(() => {});
    };

    // Try immediately
    attemptPlay();

    // Retry on media events
    v.addEventListener('loadeddata', attemptPlay);
    v.addEventListener('canplay', attemptPlay);
    v.addEventListener('canplaythrough', attemptPlay);

    // Polling fallback: keep trying every 500ms for 10 seconds
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      attemptPlay();
      if (!v.paused || attempts > 20) clearInterval(interval);
    }, 500);

    // Also play on first user interaction (strictest browser policy)
    const userGesture = () => {
      attemptPlay();
      document.removeEventListener('touchstart', userGesture);
      document.removeEventListener('click', userGesture);
      document.removeEventListener('scroll', userGesture);
    };
    document.addEventListener('touchstart', userGesture, { once: true, passive: true });
    document.addEventListener('click', userGesture, { once: true });
    document.addEventListener('scroll', userGesture, { once: true, passive: true });

    return () => {
      clearInterval(interval);
      v.removeEventListener('loadeddata', attemptPlay);
      v.removeEventListener('canplay', attemptPlay);
      v.removeEventListener('canplaythrough', attemptPlay);
      document.removeEventListener('touchstart', userGesture);
      document.removeEventListener('click', userGesture);
      document.removeEventListener('scroll', userGesture);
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
    <>
      <ProgressBar progress={0} />
      <QuizLayout>
        <div className="text-center space-y-6 sm:space-y-8 animate-slide-up">
          <div className="flex justify-center">
            <img
              src={ASSETS.logo}
              alt="Influencer Academy Logo"
              className="w-24 sm:w-32 md:w-40 animate-fade-in drop-shadow-2xl"
            />
          </div>
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight px-2">
              Existe um jeito novo de criar conteúdo, escalar marca e faturar{' '}
              <span className="text-gold-premium">sem aparecer</span>.
            </h1>
          </div>
          <div className="my-6 sm:my-8 flex justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-[9/16] rounded-xl overflow-hidden border-2 border-gold-premium shadow-elegant">
              <video
                ref={videoRef}
                src={ASSETS.heroVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover animate-fade-in"
              />
              <button
                onClick={toggleMute}
                className="absolute bottom-4 right-4 p-3 rounded-full bg-navy-deep/80 border border-gold-premium/50 text-gold-premium hover:bg-navy-deep transition-all duration-300 backdrop-blur-sm"
                aria-label={isMuted ? 'Ativar som' : 'Mutar'}
              >
                {isMuted ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>
                )}
              </button>
            </div>
          </div>
          <div className="max-w-3xl mx-auto px-2">
            <p className="text-base sm:text-xl md:text-2xl text-muted-foreground font-sans">
              Aprenda a criar modelos de IA ultra-realistas com 100% de consistência, escale seus conteúdos, fortaleça sua marca e venda todos os dias
            </p>
            <p className="text-base sm:text-xl md:text-2xl text-gold-light font-sans mt-4 sm:mt-6 font-semibold">
              ESCOLHA O BOTÃO PARA CONTINUAR
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pt-6 sm:pt-8">
            <QuizButton
              onClick={() => navigate('/quiz/step-2')}
              className="text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-5 w-full sm:w-auto"
            >
              Sou homem
            </QuizButton>
            <QuizButton
              onClick={() => navigate('/quiz/step-2')}
              variant="secondary"
              className="text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-5 w-full sm:w-auto"
            >
              Sou mulher
            </QuizButton>
          </div>
        </div>
      </QuizLayout>
    </>
  );
};

// Step 2 - AI Influencers Intro
export const Step2 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={10} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Com apenas alguns cliques, eu vou te mostrar tudo o que já é possível fazer com a nova tendência que está explodindo em 2026 lá fora: as{' '}
              <span className="text-gold-premium">influencers de IA</span>.
            </h1>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <img src={ASSETS.influencerEmily} alt="Emily Pellegrini - AI Influencer" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
              </div>
              <div>
                <img src={ASSETS.influencerFiona} alt="Fiona Pellegrini - AI Influencer" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
              </div>
              <div>
                <img src={ASSETS.influencerEva} alt="Eva Delonne - Singer Model" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
              </div>
            </div>
            <p className="text-center text-sm sm:text-lg md:text-xl text-gold-light font-sans mt-4 sm:mt-6">
              Clique no botão abaixo e descubra tudo em menos de 2 minutos.
            </p>
          </div>
          <NavButtons onBack={() => navigate('/')} onNext={() => navigate('/quiz/step-3')} nextLabel="Avançar" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 3 - Infinite Photos
export const Step3 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={20} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Uma única influenciadora…{' '}
              <span className="text-gold-premium">infinitas fotos com o mesmo rosto</span>.
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground font-sans">
              Troque cenário, roupa, pose ou estilo — ela continua exatamente igual e reconhecível.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            <img src={ASSETS.influencerBusinessCar} alt="Influencer IA em ambiente profissional" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
            <img src={ASSETS.influencerBeach} alt="Influencer IA na praia" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
            <img src={ASSETS.influencerSelfie} alt="Influencer IA tirando selfie" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-2')} onNext={() => navigate('/quiz/step-4')} nextLabel="Quero ver o próximo passo" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 4 - Realism
export const Step4 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={30} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              E o nível de realismo chega a um ponto que parece{' '}
              <span className="text-gold-premium">fotografia profissional</span>.
            </h1>
          </div>
          <div className="max-w-2xl mx-auto">
            <img src={ASSETS.influencerRealismo} alt="Realismo da Influencer IA" className="mx-auto w-full max-w-xs sm:max-w-md rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-3')} onNext={() => navigate('/quiz/step-5')} nextLabel="Impressionante… continuar" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 5 - Product Presentation
export const Step5 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={40} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Sua Influencer IA também pode{' '}
              <span className="text-gold-premium">apresentar produtos reais</span>.
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground font-sans">
              Perfeito para quem vende online, faz UGC ou quer criar anúncios sem depender de modelos reais.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <img src={ASSETS.influencerProduct} alt="Influencer IA apresentando produto" className="mx-auto w-full max-w-xs sm:max-w-md rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-4')} onNext={() => navigate('/quiz/step-6')} nextLabel="Quero ver isso em vídeo" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 6 - Image to Video
export const Step6 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={50} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              A imagem vira vídeo.{' '}
              <span className="text-gold-premium">Sua Influencer ganha movimento</span>.
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground font-sans">
              O vídeo abaixo está reduzido para carregar rápido, mas dentro do método você gera em qualidade alta.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <video
              src={ASSETS.videoCrea}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant"
            />
          </div>
          <div className="text-center px-2">
            <p className="text-base sm:text-xl text-gold-light font-sans">
              É como ter uma criadora de conteúdo profissional trabalhando pra você 24h por dia.
            </p>
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-5')} onNext={() => navigate('/quiz/step-7')} nextLabel="Próxima transformação" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 7 - Fashion Collections
export const Step7 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={60} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Se você vende roupas, pode montar{' '}
              <span className="text-gold-premium">coleções inteiras</span> com a sua Influencer IA.
            </h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            <img src={ASSETS.colecao1} alt="Coleção de roupas 1" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
            <img src={ASSETS.colecao2} alt="Coleção de roupas 2" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
            <img src={ASSETS.colecao3} alt="Coleção de roupas 3" className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-6')} onNext={() => navigate('/quiz/step-8')} nextLabel="Continuar" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 8 - Video Transformation
export const Step8 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={70} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Crie várias cenas, troque looks e{' '}
              <span className="text-gold-premium">transforme tudo em vídeo</span>.
            </h1>
          </div>
          <div className="max-w-3xl mx-auto">
            <video
              src={ASSETS.videoMovimento}
              autoPlay
              loop
              muted
              playsInline
              className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant"
            />
          </div>
          <div className="text-center px-2">
            <p className="text-base sm:text-xl text-muted-foreground font-sans">
              Mas antes de avançar, quero te mostrar algo ainda mais forte:
            </p>
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-7')} onNext={() => navigate('/quiz/step-9')} nextLabel="Quero ver" />
        </div>
      </QuizLayout>
    </>
  );
};
