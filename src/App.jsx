import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUIZ_QUESTIONS, PERSONAS } from './data/quizData';
import Quiz from './components/Quiz';
import ResultCard from './components/ResultCard';
import LeadGenForm from './components/LeadGenForm';
import { Camera, RefreshCcw } from 'lucide-react';

function App() {
  const [step, setStep] = useState('start'); // start, quiz, result
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({ A: 0, B: 0, C: 0, D: 0 });
  const [result, setResult] = useState(null);
  const [isCaptureMode, setIsCaptureMode] = useState(false);

  const startQuiz = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setScores({ A: 0, B: 0, C: 0, D: 0 });
    setResult(null);
  };

  const handleAnswer = (optionScores) => {
    const newScores = { ...scores };
    Object.keys(optionScores).forEach(key => {
      if (newScores[key] !== undefined) {
        newScores[key] += optionScores[key];
      }
    });
    setScores(newScores);

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResult(newScores);
    }
  };

  const calculateResult = (finalScores) => {
    const stats = {};
    const keys = ['A', 'B', 'C', 'D'];
    
    // Find max possible for normalized percentage
    const maxScore = Math.max(...Object.values(finalScores));
    keys.forEach(k => {
      // Create a more dynamic feeling percentage
      const percentage = Math.round((finalScores[k] / (maxScore || 1)) * 90 + Math.random() * 10);
      stats[k] = Math.min(percentage, 100);
    });

    // Special Logic for Persona E (Digital Nomad)
    const sortedScores = Object.entries(finalScores).sort((a, b) => b[1] - a[1]);
    let resultId = sortedScores[0][0];

    if (sortedScores[0][1] - sortedScores[1][1] <= 1 && sortedScores[0][1] > 3) {
      resultId = 'E';
    }

    setResult({
      persona: PERSONAS[resultId],
      stats: stats
    });
    setStep('result');
  };

  const toggleCaptureMode = () => {
    setIsCaptureMode(!isCaptureMode);
  };

  const resetQuiz = () => {
    setStep('start');
    setIsCaptureMode(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isCaptureMode ? 'bg-white' : 'bg-logitech-light'} flex flex-col items-center justify-center p-4 md:p-8`}>
      
      {/* Animated Mesh Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-logitech-blue opacity-10 blur-[150px]"
        />
        <motion.div 
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -45, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-logitech-teal opacity-[0.15] blur-[120px]"
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'start' && (
          <motion.div 
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white p-12 rounded-[40px] shadow-2xl text-center relative z-10 border-b-8 border-logitech-teal"
          >
            <div className="flex justify-center mb-8">
              <img src="https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg" alt="Logitech" className="h-6" />
            </div>
            <h1 className="text-[22px] sm:text-[26px] font-black text-gray-900 mb-5 leading-tight italic tracking-tight flex justify-center whitespace-nowrap">
              找到你的<span className="text-logitech-teal">最佳羅技校園裝備神隊友</span>
            </h1>
            <p className="text-gray-500 mb-10 text-lg font-medium leading-relaxed">
              透過 8 個情境分析，找到屬於你的<br/>
              <span className="text-black font-bold">校園專屬神隊友裝備</span>。
            </p>
            <button
              onClick={startQuiz}
              className="w-full bg-black text-white py-6 rounded-3xl font-black text-xl hover:bg-opacity-80 transition-all shadow-xl active:scale-95"
            >
              立即開始鑑定
            </button>
            <p className="mt-8 text-xs text-gray-400 font-bold tracking-widest uppercase">
              #LogitechCampus #Ambassador
            </p>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div 
            key="quiz"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="z-10 w-full max-w-xl"
          >
            <Quiz 
              question={QUIZ_QUESTIONS[currentQuestionIndex]} 
              currentIndex={currentQuestionIndex}
              total={QUIZ_QUESTIONS.length}
              onAnswer={handleAnswer} 
            />
          </motion.div>
        )}

        {step === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 flex flex-col items-center w-full max-w-2xl"
          >
            <div className={`${isCaptureMode ? 'scale-110' : ''} transition-transform duration-500`}>
              <ResultCard result={result} isCaptureMode={isCaptureMode} />
            </div>

            <div className={`mt-10 flex flex-col items-center space-y-6 w-full ${isCaptureMode ? 'hidden' : ''}`}>
              <div className="flex space-x-4">
                <button 
                  onClick={toggleCaptureMode}
                  className="flex items-center space-x-2 bg-white text-logitech-blue border-2 border-logitech-blue px-6 py-3 rounded-full font-bold hover:bg-logitech-blue hover:text-white transition-all shadow-md"
                >
                  <Camera size={20} />
                  <span>一鍵準備分享圖</span>
                </button>
                <button 
                  onClick={resetQuiz}
                  className="flex items-center space-x-2 bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-bold hover:bg-gray-300 transition-all shadow-md"
                >
                  <RefreshCcw size={20} />
                  <span>重新測驗</span>
                </button>
              </div>

              <div className="w-full max-w-md bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold text-center mb-2">🎁 領取你的專屬回饋</h3>
                <p className="text-gray-500 text-sm text-center mb-6">
                  截圖分享至 IG Story / Threads 並標記 @logi_campus_ambassador，<br/>即可參加抽獎！
                </p>
                <LeadGenForm persona={result?.persona} />
              </div>
            </div>

            {isCaptureMode && (
              <button 
                onClick={toggleCaptureMode}
                className="mt-8 bg-black text-white px-8 py-3 rounded-full font-bold shadow-2xl animate-pulse"
              >
                退出捕捉模式
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!isCaptureMode && (
        <footer className="mt-auto pt-10 text-gray-400 text-xs">
          © 2026 Logitech Campus Ambassador Program. All Rights Reserved.
        </footer>
      )}
    </div>
  );
}

export default App;
