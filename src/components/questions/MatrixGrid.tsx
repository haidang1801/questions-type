import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface MatrixGridProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const MatrixGrid: React.FC<MatrixGridProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [ratings, setRatings] = useState<Record<string, number>>({});

  const scaleLabels = ['Very Dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'];

  const handleRating = (optionId: string, rating: number) => {
    setRatings(prev => ({ ...prev, [optionId]: rating }));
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
      <div className="overflow-x-auto">
        <div className="min-w-full">
          <div className="grid grid-cols-6 gap-1 sm:gap-2 mb-3 sm:mb-4">
            <div></div>
            {scaleLabels.map((label, index) => (
              <div 
                key={index} 
                className="text-xs sm:text-xs text-center font-medium px-1"
                style={{ color: theme.colors[700] }}
              >
                {label}
              </div>
            ))}
          </div>
          {question.options?.map((option) => (
            <div key={option.id} className="grid grid-cols-6 gap-1 sm:gap-2 items-center mb-2 sm:mb-3">
              <div className="text-xs sm:text-sm font-medium text-gray-900 pr-1">{option.text}</div>
              {scaleLabels.map((_, index) => (
                <div key={index} className="flex justify-center">
                  <input
                    type="radio"
                    name={`rating-${option.id}`}
                    value={index + 1}
                    checked={ratings[option.id] === index + 1}
                    onChange={() => handleRating(option.id, index + 1)}
                    className="w-3 h-3 sm:w-4 sm:h-4 focus:ring-2"
                    style={{
                      color: theme.colors[500],
                      borderColor: theme.colors[300],
                      '--tw-ring-color': theme.colors[500]
                    } as React.CSSProperties}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};