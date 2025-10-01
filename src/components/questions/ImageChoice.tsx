import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ImageChoiceProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const ImageChoice: React.FC<ImageChoiceProps> = ({ question, theme, colorStyle }) => {
  const [selectedOption, setSelectedOption] = useState<string>('');

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      {question.description && (
        <p className="text-gray-600 mb-4">{question.description}</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {question.options?.map((option) => (
          <label 
            key={option.id} 
            className="cursor-pointer border-2 rounded-lg overflow-hidden transition-all"
            style={{
              borderColor: selectedOption === option.id ? theme.colors[500] : theme.colors[200],
              backgroundColor: selectedOption === option.id ? theme.colors[50] : 'white'
            }}
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option.id}
              checked={selectedOption === option.id}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="sr-only"
            />
            {option.image && (
              <img 
                src={option.image} 
                alt={option.text}
                className="w-full h-24 sm:h-32 object-cover"
              />
            )}
            <div className="p-2 sm:p-3">
              <span className="text-sm font-medium text-gray-900">{option.text}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};