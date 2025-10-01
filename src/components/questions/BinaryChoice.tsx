import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface BinaryChoiceProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const BinaryChoice: React.FC<BinaryChoiceProps> = ({ question, theme, colorStyle = 'gradient' }) => {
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
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
        {question.options?.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelectedOption(option.id)}
            className="px-4 sm:px-8 py-3 sm:py-4 rounded-xl font-bold transition-all text-sm sm:text-base"
            style={
              selectedOption === option.id
                ? {
                    background: colorStyle === 'solid' 
                      ? theme.colors[500]
                      : `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
                    color: 'white',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
                  }
                : {
                    backgroundColor: 'white',
                    color: '#374151',
                    border: `2px solid ${theme.colors[200]}`,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }
            }
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};