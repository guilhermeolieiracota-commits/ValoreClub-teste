import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { HomePage, Step2, Step3, Step4, Step5, Step6, Step7, Step8 } from "./pages/QuizStepsA";
import { Step9, Step10, Step11, Step12, Step13, LoadingScreen, FinalPage, NotFoundPage } from "./pages/QuizStepsB";

function App() {
  return (
    <div className="App">
      <Toaster richColors position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quiz/step-2" element={<Step2 />} />
          <Route path="/quiz/step-3" element={<Step3 />} />
          <Route path="/quiz/step-4" element={<Step4 />} />
          <Route path="/quiz/step-5" element={<Step5 />} />
          <Route path="/quiz/step-6" element={<Step6 />} />
          <Route path="/quiz/step-7" element={<Step7 />} />
          <Route path="/quiz/step-8" element={<Step8 />} />
          <Route path="/quiz/step-9" element={<Step9 />} />
          <Route path="/quiz/step-10" element={<Step10 />} />
          <Route path="/quiz/step-11" element={<Step11 />} />
          <Route path="/quiz/step-12" element={<Step12 />} />
          <Route path="/quiz/step-13" element={<Step13 />} />
          <Route path="/quiz/loading" element={<LoadingScreen />} />
          <Route path="/quiz/final" element={<FinalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
