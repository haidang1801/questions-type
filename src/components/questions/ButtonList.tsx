import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ButtonListProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const ButtonList: React.FC<ButtonListProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [ratings, setRatings] = useState<Record<string, number>>({});

  const handleRating = (optionId: string, rating: number) => {
    setRatings(prev => ({ ...prev, [optionId]: rating }));
  };

  const ratingLabels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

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
      <div className="space-y-6">
        {question.options?.map((option) => (
          <div key={option.id} className="space-y-3">
            <h4 className="font-medium text-gray-900">{option.text}</h4>
            <div className="flex space-x-2">
              {ratingLabels.map((label, index) => (
                <button
                  key={index}
                  onClick={() => handleRating(option.id, index + 1)}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                  style={
                    ratings[option.id] === index + 1
                      ? {
                          background: colorStyle === 'solid' 
                            ? theme.colors[500]
                            : `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
                          color: 'white',
                          transform: 'scale(1.05)',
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
                    if (ratings[option.id] !== index + 1) {
                      e.currentTarget.style.backgroundColor = theme.colors[50];
                      e.currentTarget.style.borderColor = theme.colors[300];
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (ratings[option.id] !== index + 1) {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.borderColor = theme.colors[200];
                    }
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};