import React, { useState } from 'react';
import { GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface RankedChoiceProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const RankedChoice: React.FC<RankedChoiceProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [orderedOptions, setOrderedOptions] = useState(question.options || []);

  const moveOption = (index: number, direction: 'up' | 'down') => {
    const newOptions = [...orderedOptions];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < newOptions.length) {
      [newOptions[index], newOptions[targetIndex]] = [newOptions[targetIndex], newOptions[index]];
      setOrderedOptions(newOptions);
    }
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
      <div className="space-y-2">
        {orderedOptions.map((option, index) => (
          <div
            key={option.id}
            className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 bg-white rounded-lg border shadow-sm"
            style={{ borderColor: theme.colors[200] }}
          >
            <GripVertical className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: theme.colors[400] }} />
            <span 
              className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 text-white text-xs sm:text-sm font-medium rounded-full flex items-center justify-center"
              style={{ backgroundColor: theme.colors[500] }}
            >
              {index + 1}
            </span>
            <span className="flex-1 text-gray-900 text-sm sm:text-base">{option.text}</span>
            <div className="flex space-x-1">
              <button
                onClick={() => moveOption(index, 'up')}
                disabled={index === 0}
                className={`p-1 rounded transition-colors ${
                  index === 0 
                    ? 'text-gray-300 cursor-not-allowed' 
                    : ''
                }`}
                style={index === 0 ? {} : { color: theme.colors[400] }}
                onMouseEnter={(e) => {
                  if (index !== 0) {
                    e.currentTarget.style.color = theme.colors[600];
                  }
                }}
                onMouseLeave={(e) => {
                  if (index !== 0) {
                    e.currentTarget.style.color = theme.colors[400];
                  }
                }}
              >
                <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
              <button
                onClick={() => moveOption(index, 'down')}
                disabled={index === orderedOptions.length - 1}
                className={`p-1 rounded transition-colors ${
                  index === orderedOptions.length - 1 
                    ? 'text-gray-300 cursor-not-allowed' 
                    : ''
                }`}
                style={index === orderedOptions.length - 1 ? {} : { color: theme.colors[400] }}
                onMouseEnter={(e) => {
                  if (index !== orderedOptions.length - 1) {
                    e.currentTarget.style.color = theme.colors[600];
                  }
                }}
                onMouseLeave={(e) => {
                  if (index !== orderedOptions.length - 1) {
                    e.currentTarget.style.color = theme.colors[400];
                  }
                }}
              >
                <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};