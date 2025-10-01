import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface NPSProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const NPS: React.FC<NPSProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [rating, setRating] = useState<number | null>(null);

  const getScoreLabel = (score: number) => {
    if (score >= 0 && score <= 6) return 'Detractor';
    if (score >= 7 && score <= 8) return 'Passive';
    return 'Promoter';
  };

  const getScoreColor = (score: number) => {
    if (score >= 0 && score <= 6) return 'text-red-600 bg-red-50 border-red-200';
    if (score >= 7 && score <= 8) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  return (
    <div 
      className="question-card"
      style={{
        background: colorStyle === 'solid' 
          ? theme.colors[50]
          : `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      {question.description && (
        <p className="text-gray-600 mb-4">{question.description}</p>
      )}
      <div className="grid grid-cols-11 gap-1 sm:gap-2 mb-4">
        {[...Array(11)].map((_, index) => (
          <button
            key={index}
            onClick={() => setRating(index)}
            className="aspect-square rounded-xl font-bold transition-all text-xs sm:text-sm"
            style={
              rating === index
                ? {
                    background: colorStyle === 'solid' 
                      ? theme.colors[500]
                      : `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
                    color: 'white',
                    transform: 'scale(1.1)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
                  }
                : {
                    backgroundColor: 'white',
                    color: '#374151',
                    border: `2px solid ${theme.colors[200]}`,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }
            }
            onMouseEnter={(e) => {
              if (rating !== index) {
                e.currentTarget.style.backgroundColor = theme.colors[50];
                e.currentTarget.style.borderColor = theme.colors[300];
              }
            }}
            onMouseLeave={(e) => {
              if (rating !== index) {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.borderColor = theme.colors[200];
              }
            }}
          >
            {index}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-sm text-gray-600 mb-4">
        <span>Not at all likely</span>
        <span>Extremely likely</span>
      </div>
      {rating !== null && (
        <div className="text-center rounded-xl p-3 border">
          <span className={`font-bold text-lg px-3 py-1 rounded-lg ${getScoreColor(rating)}`}>
            {getScoreLabel(rating)} ({rating}/10)
          </span>
        </div>
      )}
    </div>
  );
};