import React, { useState, useEffect } from 'react';
import { ExternalLink, Clock, ArrowRight } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface RedirectUrlProps {
  question: Question;
  theme: ColorTheme;
}

export const RedirectUrl: React.FC<RedirectUrlProps> = ({ question, theme }) => {
  const [countdown, setCountdown] = useState(5);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsRedirecting(true);
    }
  }, [countdown]);

  const handleRedirectNow = () => {
    setIsRedirecting(true);
    // In a real app, this would redirect to the URL
    // window.location.href = question.placeholder || 'https://example.com';
  };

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
          <ExternalLink className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
          {question.title}
        </h2>
        {question.description && (
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed mb-4">
            {question.description}
          </p>
        )}
      </div>

      {!isRedirecting ? (
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm sm:text-base">
              Tự động chuyển hướng trong <span className="font-bold" style={{ color: theme.colors[700] }}>{countdown}</span> giây
            </span>
          </div>
          
          <div 
            className="text-xs sm:text-sm text-gray-500 mb-4 p-3 rounded-xl border"
            style={{
              backgroundColor: theme.colors[100],
              borderColor: theme.colors[200]
            }}
          >
            Đích đến: <span className="font-mono bg-white px-2 py-1 rounded shadow-sm">
              {question.placeholder || 'https://example.com'}
            </span>
          </div>

          <button 
            onClick={handleRedirectNow}
            className="px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base font-bold rounded-xl text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:ring-2 focus:ring-offset-2 inline-flex items-center space-x-2"
            style={{
              background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
          >
            <span>Chuyển hướng ngay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div 
            className="animate-spin w-6 h-6 border-2 border-t-transparent rounded-full mx-auto"
            style={{ borderColor: theme.colors[400] }}
          ></div>
          <p className="text-gray-600">Đang chuyển hướng...</p>
        </div>
      )}
    </div>
  );
};