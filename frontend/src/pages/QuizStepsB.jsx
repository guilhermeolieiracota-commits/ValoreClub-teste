import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ProgressBar, QuizLayout, QuizButton, NavButtons } from '../components/QuizComponents';
import { ASSETS, FEEDBACK_IMAGES, QUIZ_OPTIONS_STEP11, INCLUDED_FEATURES, NOTIFICATION_NAMES, CHECKOUT_URL } from '../data/mock';
import { toast } from 'sonner';

// Step 9 - Existing Videos
export const Step9 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={80} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Você pode colocar sua Influencer{' '}
              <span className="text-gold-premium">dentro de vídeos que já existem</span>.
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground font-sans">
              Com apenas dois cliques e usando uma ferramenta gratuita.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 max-w-4xl mx-auto">
            <div>
              <video src={ASSETS.videoOriginal} autoPlay loop muted playsInline className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
              <p className="text-center text-muted-foreground font-sans mt-2 sm:mt-3 text-sm sm:text-base">Original</p>
            </div>
            <div>
              <video src={ASSETS.videoModelo} autoPlay loop muted playsInline className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant" />
              <p className="text-center text-muted-foreground font-sans mt-2 sm:mt-3 text-sm sm:text-base">Modelo</p>
            </div>
          </div>
          <div className="text-center px-2">
            <p className="text-base sm:text-xl text-green-400 font-sans font-semibold">
              Perfeito para criar conteúdos virais e chamar atenção rapidamente.
            </p>
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-8')} onNext={() => navigate('/quiz/step-10')} nextLabel="Eu entendi vamos seguir" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 10 - ComfyUI Advanced
export const Step10 = () => {
  const navigate = useNavigate();
  const [muted, setMuted] = useState(true);
  return (
    <>
      <ProgressBar progress={85} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              No nível avançado, você desbloqueia o poder{' '}
              <span className="text-gold-premium">da criação com fluxos inteligentes</span>
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground font-sans">
              Vou te mostrar ferramentas gratuitas e pagas para usar fluxos inteligentes.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 max-w-4xl mx-auto items-start">
            <div className="relative">
              <video
                src={ASSETS.videoComfyVertical}
                autoPlay
                loop
                muted={!muted}
                playsInline
                className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant aspect-[9/16] object-cover"
              />
              <button
                onClick={() => setMuted(!muted)}
                className="absolute bottom-3 right-3 p-2 rounded-full bg-navy-deep/70 backdrop-blur-sm border border-gold-premium/50 text-gold-premium hover:bg-navy-deep/90 transition-all"
              >
                {muted ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
                )}
              </button>
            </div>
            <video
              src={ASSETS.videoComfyHorizontal}
              autoPlay
              loop
              muted
              playsInline
              className="w-full rounded-lg sm:rounded-xl border-2 border-gold-premium shadow-elegant aspect-video object-cover"
            />
          </div>
          <NavButtons onBack={() => navigate('/quiz/step-9')} onNext={() => navigate('/quiz/step-11')} nextLabel="Vamos seguir" />
        </div>
      </QuizLayout>
    </>
  );
};

// Step 11 - Quiz Question
export const Step11 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={85} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-3 sm:space-y-4 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Qual é a <span className="text-gold-premium">principal utilidade</span> que você quer para sua Influencer IA?
            </h1>
          </div>
          <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
            {QUIZ_OPTIONS_STEP11.map((option, idx) => (
              <button
                key={idx}
                onClick={() => navigate('/quiz/step-12')}
                className="w-full p-4 sm:p-6 bg-card border-2 border-gold-premium/30 rounded-lg hover:border-gold-premium hover:bg-gold-premium/10 transition-all text-left group"
              >
                <span className="text-base sm:text-xl font-sans text-foreground group-hover:text-gold-premium transition-colors">
                  {option}
                </span>
              </button>
            ))}
          </div>
          <div className="flex justify-start pt-6 sm:pt-8">
            <button
              onClick={() => navigate('/quiz/step-10')}
              className="flex items-center gap-2 text-gold-light hover:text-gold-premium transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5"><path d="m15 18-6-6 6-6"/></svg>
              <span className="font-sans text-sm sm:text-base">Voltar</span>
            </button>
          </div>
        </div>
      </QuizLayout>
    </>
  );
};

// Step 12 - CTA
export const Step12 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={90} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="text-center space-y-4 sm:space-y-6 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              E se eu te mostrasse todo o processo{' '}
              <span className="text-gold-premium">passo a passo</span>, mesmo que você nunca tenha usado IA?
            </h1>
            <p className="text-base sm:text-xl md:text-2xl text-muted-foreground font-sans">
              Incluindo ferramentas gratuitas para você começar ainda hoje.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pt-6 sm:pt-8">
            <QuizButton
              onClick={() => navigate('/quiz/step-13')}
              className="text-base sm:text-xl px-8 sm:px-12 py-4 sm:py-5 w-full sm:w-auto"
            >
              Sim, eu quero aprender isso
            </QuizButton>
            <QuizButton
              onClick={() => navigate('/quiz/step-13')}
              variant="secondary"
              className="text-base sm:text-xl px-8 sm:px-12 py-4 sm:py-5 w-full sm:w-auto"
            >
              Agora não
            </QuizButton>
          </div>
          <div className="flex justify-start pt-6 sm:pt-8">
            <button
              onClick={() => navigate('/quiz/step-11')}
              className="flex items-center gap-2 text-gold-light hover:text-gold-premium transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5"><path d="m15 18-6-6 6-6"/></svg>
              <span className="font-sans text-sm sm:text-base">Voltar</span>
            </button>
          </div>
        </div>
      </QuizLayout>
    </>
  );
};

// Step 13 - Access Unlocked
export const Step13 = () => {
  const navigate = useNavigate();
  return (
    <>
      <ProgressBar progress={100} />
      <QuizLayout>
        <div className="space-y-6 sm:space-y-10 animate-slide-up">
          <div className="max-w-2xl mx-auto bg-green-500/10 border-2 border-green-500 rounded-lg p-4 sm:p-8 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 sm:w-16 sm:h-16 text-green-500 mx-auto mb-3 sm:mb-4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
            <h2 className="text-lg sm:text-2xl font-bold text-green-500 font-sans">
              Acesso liberado ao Influencer Academy!
            </h2>
          </div>
          <div className="text-center space-y-4 sm:space-y-6 px-2">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Seu treinamento estará disponível na{' '}
              <span className="text-gold-premium">próxima página</span>.
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground font-sans max-w-3xl mx-auto">
              Você vai aprender tudo: criação das Influencers, prompts profissionais, vídeos realistas, UGC, anúncios, cenários, roupas, deepfake e como monetizar isso rapidamente.
            </p>
          </div>
          <div className="text-center pt-6 sm:pt-8">
            <QuizButton
              onClick={() => navigate('/quiz/loading')}
              className="text-base sm:text-xl px-8 sm:px-12 py-4 sm:py-5 w-full sm:w-auto"
            >
              Acessar agora
            </QuizButton>
          </div>
          <div className="flex justify-start pt-6 sm:pt-8">
            <button
              onClick={() => navigate('/quiz/step-12')}
              className="flex items-center gap-2 text-gold-light hover:text-gold-premium transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5"><path d="m15 18-6-6 6-6"/></svg>
              <span className="font-sans text-sm sm:text-base">Voltar</span>
            </button>
          </div>
        </div>
      </QuizLayout>
    </>
  );
};

// Loading Screen
export const LoadingScreen = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/quiz/final');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <>
      <ProgressBar progress={100} />
      <QuizLayout>
        <div className="min-h-[50vh] sm:min-h-[60vh] flex flex-col items-center justify-center space-y-6 sm:space-y-8 animate-fade-in">
          <div className="relative">
            <div className="w-16 h-16 sm:w-24 sm:h-24 border-4 border-gold-premium/30 border-t-gold-premium rounded-full animate-spin" />
          </div>
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-foreground text-center px-4">
            Preparando seu acesso<span className="animate-pulse">...</span>
          </h1>
        </div>
      </QuizLayout>
    </>
  );
};

// Final Sales Page
export const FinalPage = () => {
  const navigate = useNavigate();
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const name = NOTIFICATION_NAMES[Math.floor(Math.random() * NOTIFICATION_NAMES.length)];
      toast.success(`${name} acabou de garantir acesso!`, { duration: 4000 });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <ProgressBar progress={100} />
      <QuizLayout>
        <div className="space-y-8 sm:space-y-12 animate-slide-up pb-8 sm:pb-16">
          {/* Header */}
          <div className="text-center space-y-4 sm:space-y-6 px-2">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Acesso completo com{' '}
              <span className="text-gold-premium">bônus por tempo limitado</span>!
            </h1>
            <p className="text-lg sm:text-2xl md:text-3xl text-gold-light font-sans font-semibold">
              Influencer Academy + Comunidade + Suporte Premium
            </p>
          </div>

          {/* Logo */}
          <div className="flex justify-center my-6 sm:my-8">
            <img src={ASSETS.logo} alt="Influencer Academy" className="w-32 sm:w-48 md:w-64 animate-fade-in drop-shadow-2xl" />
          </div>

          {/* Features List */}
          <div className="max-w-2xl mx-auto bg-card border-2 border-gold-premium rounded-lg p-4 sm:p-8 shadow-gold">
            <h2 className="text-lg sm:text-2xl font-bold text-gold-premium mb-4 sm:mb-6 text-center font-sans">
              O que está incluído:
            </h2>
            <ul className="space-y-3 sm:space-y-4">
              {INCLUDED_FEATURES.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 sm:gap-3 text-sm sm:text-lg text-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                  <span className="font-sans">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feedback Images */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg sm:text-2xl font-bold text-gold-premium mb-4 sm:mb-6 text-center font-sans">
              Resultados reais dos nossos alunos:
            </h2>
            <div className="columns-2 sm:columns-3 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
              {FEEDBACK_IMAGES.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedFeedback(selectedFeedback === idx ? null : idx)}
                  className="break-inside-avoid rounded-xl overflow-hidden border border-gold-premium/30 shadow-lg cursor-pointer transition-all duration-500 hover:shadow-gold hover:border-gold-premium/60"
                  style={{
                    animation: `float-gentle ${3 + (idx % 3) * 0.8}s ease-in-out infinite`,
                    animationDelay: `${idx * 0.4}s`,
                  }}
                >
                  <img src={img} alt={`Resultado de aluno ${idx + 1}`} className="w-full h-auto object-cover" loading="lazy" />
                </div>
              ))}
            </div>
            {selectedFeedback !== null && (
              <div
                className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
                onClick={() => setSelectedFeedback(null)}
              >
                <img
                  src={FEEDBACK_IMAGES[selectedFeedback]}
                  alt={`Resultado de aluno ${selectedFeedback + 1}`}
                  className="max-w-full max-h-[85vh] rounded-xl border-2 border-gold-premium shadow-gold animate-scale-in object-contain"
                />
              </div>
            )}
          </div>

          {/* Pricing */}
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-gold-premium/20 to-gold-light/20 border-2 border-gold-premium rounded-lg p-4 sm:p-8 text-center">
            <div className="space-y-3 sm:space-y-4">
              <p className="text-muted-foreground text-base sm:text-lg line-through">De R$ 197,00</p>
              <p className="text-3xl sm:text-5xl md:text-6xl font-bold text-gold-premium">por 12x R$9,00</p>
              <p className="text-lg sm:text-2xl text-foreground font-sans">
                ou <span className="font-bold text-gold-light">R$77,90</span> à vista
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center space-y-4 sm:space-y-6">
            <QuizButton
              onClick={() => window.open(CHECKOUT_URL, '_blank')}
              className="text-base sm:text-2xl px-8 sm:px-16 py-4 sm:py-6 animate-pulse w-full sm:w-auto"
            >
              Desbloquear acesso ao Influencer Academy
            </QuizButton>
            <div className="max-w-xl mx-auto bg-green-500/10 border border-green-500 rounded-lg p-4 sm:p-6">
              <p className="text-green-500 font-sans text-sm sm:text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                Garantia de 7 dias para testar tudo sem risco
              </p>
            </div>
          </div>

          {/* Back Button */}
          <div className="flex justify-start pt-6 sm:pt-8">
            <button
              onClick={() => navigate('/quiz/step-13')}
              className="flex items-center gap-2 text-gold-light hover:text-gold-premium transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5"><path d="m15 18-6-6 6-6"/></svg>
              <span className="font-sans text-sm sm:text-base">Voltar</span>
            </button>
          </div>
        </div>
      </QuizLayout>
    </>
  );
};

// 404 Page
export const NotFoundPage = () => {
  const location = useLocation();
  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-gold-premium">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Página não encontrada</p>
        <a href="/" className="text-gold-light underline hover:text-gold-premium">
          Voltar ao início
        </a>
      </div>
    </div>
  );
};
