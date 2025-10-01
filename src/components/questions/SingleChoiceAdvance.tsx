import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface SingleChoiceAdvanceProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const SingleChoiceAdvance: React.FC<SingleChoiceAdvanceProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [selectedOption, setSelectedOption] = useState<string>('');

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
        <p className="text-gray-600 mb-6">{question.description}</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.options?.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelectedOption(option.id)}
            className="relative p-4 rounded-xl transition-all duration-300 text-left group hover:scale-105"
            style={
              selectedOption === option.id
                ? {
                    background: colorStyle === 'solid' 
                      ? theme.colors[500]
                      : `linear-gradient(135deg, ${theme.colors[500]}, ${theme.colors[600]})`,
                    color: 'white',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                    transform: 'scale(1.02)'
                  }
                : {
                    backgroundColor: 'white',
                    color: '#374151',
                    border: `2px solid ${theme.colors[200]}`,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }
            }
            onMouseEnter={(e) => {
              if (selectedOption !== option.id) {
                e.currentTarget.style.borderColor = theme.colors[400];
                e.currentTarget.style.backgroundColor = theme.colors[50];
              }
            }}
            onMouseLeave={(e) => {
              if (selectedOption !== option.id) {
                e.currentTarget.style.borderColor = theme.colors[200];
                e.currentTarget.style.backgroundColor = 'white';
              }
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{option.text}</span>
              {selectedOption === option.id && (
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            
            {/* Animated selection indicator */}
            <div 
              className="absolute bottom-0 left-0 h-1 rounded-b-xl transition-all duration-300"
              style={{
                width: selectedOption === option.id ? '100%' : '0%',
                backgroundColor: 'rgba(255,255,255,0.3)'
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
};