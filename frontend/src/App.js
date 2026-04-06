import React, { useState, useCallback } from "react";
import "./App.css";
import { Toaster } from "sonner";
import { SlideTransition, useSwipe } from "./components/SlideTransition";
import { ProgressBar } from "./components/QuizComponents";
import { HomePage, Step2, Step3, Step4, Step5, Step6, Step7, Step8 } from "./pages/QuizStepsA";
import { Step9, Step10, Step11, Step12, Step13, LoadingScreen, FinalPage } from "./pages/QuizStepsB";

const STEPS = [
  { component: HomePage, progress: 0 },
  { component: Step2, progress: 10 },
  { component: Step3, progress: 20 },
  { component: Step4, progress: 30 },
  { component: Step5, progress: 40 },
  { component: Step6, progress: 50 },
  { component: Step7, progress: 60 },
  { component: Step8, progress: 70 },
  { component: Step9, progress: 80 },
  { component: Step10, progress: 85 },
  { component: Step11, progress: 85 },
  { component: Step12, progress: 90 },
  { component: Step13, progress: 100 },
  { component: LoadingScreen, progress: 100 },
  { component: FinalPage, progress: 100 },
];

function App() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState('forward');

  const goNext = useCallback(() => {
    setDirection('forward');
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }, []);

  const goBack = useCallback(() => {
    setDirection('back');
    setStep((s) => Math.max(s - 1, 0));
  }, []);

  const goTo = useCallback((idx) => {
    setDirection(idx > step ? 'forward' : 'back');
    setStep(idx);
  }, [step]);

  const swipe = useSwipe(goNext, goBack);

  const { component: StepComponent, progress } = STEPS[step];

  return (
    <div
      className="App app-container"
      {...swipe}
    >
      <Toaster richColors position="top-center" />
      <ProgressBar progress={progress} currentStep={step + 1} totalSteps={STEPS.length} />
      <SlideTransition stepIndex={step} direction={direction}>
        <StepComponent
          onNext={goNext}
          onBack={goBack}
          goTo={goTo}
          currentStep={step}
        />
      </SlideTransition>
    </div>
  );
}

export default App;
