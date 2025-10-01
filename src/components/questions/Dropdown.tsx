import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface DropdownProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const Dropdown: React.FC<DropdownProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);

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
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="form-input text-left flex items-center justify-between cursor-pointer"
          style={{
            borderColor: theme.colors[200],
            '--tw-ring-color': theme.colors[500]
          } as React.CSSProperties}
        >
          <span className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
            {selectedOption 
              ? question.options?.find(opt => opt.id === selectedOption)?.text 
              : 'Select an option...'
            }
          </span>
          <ChevronDown 
            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            style={{ color: theme.colors[500] }}
          />
        </button>
        {isOpen && (
          <div 
            className="absolute z-10 w-full mt-2 bg-white border-2 rounded-xl shadow-2xl"
            style={{ borderColor: theme.colors[200] }}
          >
            {question.options?.map((option) => (
              <button
                key={option.id}
                onClick={() => {
                  setSelectedOption(option.id);
                  setIsOpen(false);
                }}
                className="w-full px-4 py-3 text-left transition-all duration-200 first:rounded-t-xl last:rounded-b-xl font-medium"
                style={{
                  ':hover': { backgroundColor: theme.colors[50] },
                  ':focus': { backgroundColor: theme.colors[50] }
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.colors[50]}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
              >
                {option.text}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};