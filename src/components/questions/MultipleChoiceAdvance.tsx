import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface MultipleChoiceAdvanceProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const MultipleChoiceAdvance: React.FC<MultipleChoiceAdvanceProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleOptionChange = (optionId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionId)
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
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
        <p className="text-gray-600 mb-6">{question.description}</p>
      )}
      
      {/* Selection Counter */}
      {selectedOptions.length > 0 && (
        <div 
          className="mb-4 inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium"
          style={{
            backgroundColor: theme.colors[100],
            color: theme.colors[700],
            border: `1px solid ${theme.colors[200]}`
          }}
        >
          <Check className="w-4 h-4" />
          <span>{selectedOptions.length} selected</span>
        </div>
      )}
      
      <div className="space-y-3">
        {question.options?.map((option) => {
          const isSelected = selectedOptions.includes(option.id);
          return (
            <button
              key={option.id}
              onClick={() => handleOptionChange(option.id)}
              className="w-full p-4 rounded-xl transition-all duration-300 text-left group hover:scale-[1.02] relative overflow-hidden"
              style={
                isSelected
                  ? {
                      background: colorStyle === 'solid' 
                        ? theme.colors[500]
                        : `linear-gradient(135deg, ${theme.colors[500]}, ${theme.colors[600]})`,
                      color: 'white',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                      border: `2px solid ${theme.colors[600]}`
                    }
                  : {
                      backgroundColor: 'white',
                      color: '#374151',
                      border: `2px solid ${theme.colors[200]}`,
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }
              }
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = theme.colors[400];
                  e.currentTarget.style.backgroundColor = theme.colors[50];
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = theme.colors[200];
                  e.currentTarget.style.backgroundColor = 'white';
                }
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{option.text}</span>
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : theme.colors[100],
                    border: isSelected ? '2px solid rgba(255,255,255,0.3)' : `2px solid ${theme.colors[300]}`
                  }}
                >
                  {isSelected ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <Plus className="w-4 h-4" style={{ color: theme.colors[500] }} />
                  )}
                </div>
              </div>
              
              {/* Animated background effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors[400]}, ${theme.colors[500]})`
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};