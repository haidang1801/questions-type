import React from 'react';
import { Info, ArrowRight } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface StatementProps {
  question: Question;
  theme: ColorTheme;
}

export const Statement: React.FC<StatementProps> = ({ question, theme }) => {
  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <div className="flex items-start space-x-3 sm:space-x-4 mb-4 sm:mb-6">
        <div 
          className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg"
          style={{
            background: `linear-gradient(to right, ${theme.colors[400]}, ${theme.colors[500]})`
          }}
        >
          <Info className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
            {question.title}
          </h3>
          {question.description && (
            <div className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <p>{question.description}</p>
            </div>
          )}
        </div>
      </div>
      <div className="flex justify-center sm:justify-end">
        <button 
          className="px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base font-bold rounded-xl text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:ring-2 focus:ring-offset-2 inline-flex items-center space-x-2"
          style={{
            background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
            '--tw-ring-color': theme.colors[500]
          } as React.CSSProperties}
        >
          <span>Tiếp tục</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};