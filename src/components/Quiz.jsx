import React from 'react';
import { motion } from 'framer-motion';

function Quiz({ question, currentIndex, total, onAnswer }) {
  const progress = ((currentIndex + 1) / total) * 100;

  return (
    <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-gray-100">
      <div className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <span className="text-logitech-teal font-bold text-sm tracking-widest uppercase">Question {currentIndex + 1} of {total}</span>
          <span className="text-gray-400 font-medium text-xs">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-logitech-blue to-logitech-teal"
          />
        </div>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 leading-snug">
        {question.question}
      </h2>

      <div className="grid gap-4">
        {question.options.map((option, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAnswer(option.scores)}
            className="w-full text-left p-6 rounded-2xl border-2 border-gray-100 hover:border-logitech-teal hover:bg-logitech-teal hover:bg-opacity-5 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-gray-700 group-hover:text-logitech-teal">{option.text}</span>
              <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-logitech-teal flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-logitech-teal opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default Quiz;
