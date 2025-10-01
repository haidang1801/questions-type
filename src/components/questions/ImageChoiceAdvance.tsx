import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ImageChoiceAdvanceProps {
  question: Question;
  theme: ColorTheme;
}

export const ImageChoiceAdvance: React.FC<ImageChoiceAdvanceProps> = ({ question, theme }) => {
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
      <h3 className="question-title">{question.title}</h3>
      {question.description && (
        <p className="text-gray-600 mb-6">{question.description}</p>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {question.options?.map((option) => (
          <div
            key={option.id}
            className="relative group cursor-pointer transition-all duration-300"
            onClick={() => setSelectedOption(option.id)}
            onMouseEnter={() => setHoveredOption(option.id)}
            onMouseLeave={() => setHoveredOption('')}
          >
            <div 
              className="relative overflow-hidden rounded-2xl transition-all duration-300"
              style={{
                transform: selectedOption === option.id ? 'scale(1.05)' : hoveredOption === option.id ? 'scale(1.02)' : 'scale(1)',
                boxShadow: selectedOption === option.id 
                  ? '0 20px 40px rgba(0,0,0,0.15)' 
                  : hoveredOption === option.id 
                    ? '0 10px 25px rgba(0,0,0,0.1)' 
                    : '0 4px 6px rgba(0,0,0,0.05)'
              }}
            >
              {/* Image */}
              {option.image && (
                <div className="relative">
                  <img 
                    src={option.image} 
                    alt={option.text}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  
                  {/* Gradient Overlay */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: selectedOption === option.id 
                        ? `linear-gradient(135deg, ${theme.colors[500]}40, ${theme.colors[600]}60)`
                        : hoveredOption === option.id
                          ? `linear-gradient(135deg, ${theme.colors[400]}20, ${theme.colors[500]}30)`
                          : 'transparent'
                    }}
                  />
                  
                  {/* Selection Indicator */}
                  {selectedOption === option.id && (
                    <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg animate-pulse">
                      <Check className="w-5 h-5" style={{ color: theme.colors[500] }} />
                    </div>
                  )}
                  
                  {/* Sparkle Effect */}
                  {hoveredOption === option.id && selectedOption !== option.id && (
                    <div className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                      <Sparkles className="w-4 h-4" style={{ color: theme.colors[400] }} />
                    </div>
                  )}
                </div>
              )}
              
              {/* Text Content */}
              <div 
                className="p-4 transition-all duration-300"
                style={{
                  backgroundColor: selectedOption === option.id ? theme.colors[50] : 'white',
                  borderTop: selectedOption === option.id ? `3px solid ${theme.colors[500]}` : '3px solid transparent'
                }}
              >
                <span 
                  className="font-bold text-center block transition-colors duration-300"
                  style={{
                    color: selectedOption === option.id ? theme.colors[700] : '#374151'
                  }}
                >
                  {option.text}
                </span>
              </div>
              
              {/* Border Effect */}
              <div 
                className="absolute inset-0 rounded-2xl border-3 transition-all duration-300 pointer-events-none"
                style={{
                  borderColor: selectedOption === option.id 
                    ? theme.colors[500] 
                    : hoveredOption === option.id 
                      ? theme.colors[300] 
                      : 'transparent'
                }}
              />
            </div>
          </div>
        ))}
      </div>
      
      {/* Selection Summary */}
      {selectedOption && (
        <div 
          className="mt-6 p-4 rounded-xl border text-center"
          style={{
            backgroundColor: theme.colors[50],
            borderColor: theme.colors[200],
            color: theme.colors[700]
          }}
        >
          <div className="flex items-center justify-center space-x-2">
            <Check className="w-5 h-5" />
            <span className="font-bold">
              Selected: {question.options?.find(opt => opt.id === selectedOption)?.text}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};