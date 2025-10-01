import React from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface WelcomeScreenProps {
  question: Question;
  theme: ColorTheme;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ question, theme }) => {
  return (
    <div 
      className="question-card text-center"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <div className="mb-4 sm:mb-6">
        <div 
          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-xl"
          style={{
            background: `linear-gradient(to right, ${theme.colors[400]}, ${theme.colors[500]})`
          }}
        >
          <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
        </div>
        <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
          {question.title}
        </h2>
        {question.description && (
          <p className="text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {question.description}
          </p>
        )}
      </div>
      <button 
        className="px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base font-bold rounded-xl text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:ring-2 focus:ring-offset-2 inline-flex items-center space-x-2"
        style={{
          background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
          '--tw-ring-color': theme.colors[500]
        } as React.CSSProperties}
      >
        <span>Bắt đầu khảo sát</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};