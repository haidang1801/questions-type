import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface BinaryChoiceAdvanceProps {
  question: Question;
  theme: ColorTheme;
}

export const BinaryChoiceAdvance: React.FC<BinaryChoiceAdvanceProps> = ({ question, theme }) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [hoveredOption, setHoveredOption] = useState<string>('');

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title text-center">{question.title}</h3>
      
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center items-center">
        {question.options?.map((option, index) => {
          const isYes = option.text.toLowerCase().includes('yes') || option.text.toLowerCase().includes('có');
          const isSelected = selectedOption === option.id;
          const isHovered = hoveredOption === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => setSelectedOption(option.id)}
              onMouseEnter={() => setHoveredOption(option.id)}
              onMouseLeave={() => setHoveredOption('')}
              className="relative group transition-all duration-300 transform"
              style={{
                transform: isSelected ? 'scale(1.1)' : isHovered ? 'scale(1.05)' : 'scale(1)'
              }}
            >
              <div 
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full flex flex-col items-center justify-center font-bold text-lg sm:text-xl transition-all duration-300 shadow-lg"
                style={
                  isSelected
                    ? {
                        background: isYes 
                          ? `linear-gradient(135deg, ${theme.colors[500]}, ${theme.colors[600]})` 
                          : 'linear-gradient(135deg, #ef4444, #dc2626)',
                        color: 'white',
                        boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
                        border: '4px solid white'
                      }
                    : isHovered
                      ? {
                          backgroundColor: isYes ? theme.colors[100] : '#fee2e2',
                          color: isYes ? theme.colors[700] : '#dc2626',
                          border: `3px solid ${isYes ? theme.colors[300] : '#fca5a5'}`,
                          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                        }
                      : {
                          backgroundColor: 'white',
                          color: '#6b7280',
                          border: '2px solid #e5e7eb',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                        }
                }
              >
                {/* Icon */}
                <div className="mb-2">
                  {isYes ? (
                    <Check 
                      className="w-8 h-8 sm:w-10 sm:h-10" 
                      style={{
                        color: isSelected ? 'white' : isHovered ? theme.colors[500] : '#9ca3af'
                      }}
                    />
                  ) : (
                    <X 
                      className="w-8 h-8 sm:w-10 sm:h-10" 
                      style={{
                        color: isSelected ? 'white' : isHovered ? '#dc2626' : '#9ca3af'
                      }}
                    />
                  )}
                </div>
                
                {/* Text */}
                <span>{option.text}</span>
                
                {/* Pulse Effect */}
                {isSelected && (
                  <div 
                    className="absolute inset-0 rounded-full animate-ping opacity-30"
                    style={{
                      backgroundColor: isYes ? theme.colors[400] : '#f87171'
                    }}
                  />
                )}
              </div>
              
              {/* Glow Effect */}
              {isHovered && !isSelected && (
                <div 
                  className="absolute inset-0 rounded-full opacity-20 blur-xl"
                  style={{
                    backgroundColor: isYes ? theme.colors[400] : '#f87171'
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
      
      {/* Selection Feedback */}
      {selectedOption && (
        <div className="mt-8 text-center">
          <div 
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full font-bold text-lg"
            style={{
              backgroundColor: question.options?.find(opt => opt.id === selectedOption)?.text.toLowerCase().includes('yes') || 
                             question.options?.find(opt => opt.id === selectedOption)?.text.toLowerCase().includes('có')
                ? theme.colors[100] 
                : '#fee2e2',
              color: question.options?.find(opt => opt.id === selectedOption)?.text.toLowerCase().includes('yes') || 
                     question.options?.find(opt => opt.id === selectedOption)?.text.toLowerCase().includes('có')
                ? theme.colors[700] 
                : '#dc2626',
              border: `2px solid ${
                question.options?.find(opt => opt.id === selectedOption)?.text.toLowerCase().includes('yes') || 
                question.options?.find(opt => opt.id === selectedOption)?.text.toLowerCase().includes('có')
                  ? theme.colors[200] 
                  : '#fca5a5'
              }`
            }}
          >
            <span>Your choice: {question.options?.find(opt => opt.id === selectedOption)?.text}</span>
          </div>
        </div>
      )}
    </div>
  );
};