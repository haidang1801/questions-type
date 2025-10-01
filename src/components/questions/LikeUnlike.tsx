import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface LikeUnlikeProps {
  question: Question;
  theme: ColorTheme;
}

export const LikeUnlike: React.FC<LikeUnlikeProps> = ({ question, theme }) => {
  const [responses, setResponses] = useState<Record<string, 'like' | 'unlike' | null>>({});

  const handleResponse = (optionId: string, response: 'like' | 'unlike') => {
    setResponses(prev => ({
      ...prev,
      [optionId]: prev[optionId] === response ? null : response
    }));
  };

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
        <p className="text-gray-600 mb-6 text-sm sm:text-base">{question.description}</p>
      )}
      
      <div className="space-y-3">
        {question.options?.map((option) => (
          <div 
            key={option.id}
            className="flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-300 border-2"
            style={{
              backgroundColor: 'white',
              borderColor: theme.colors[200]
            }}
          >
            <span className="text-gray-900 font-medium text-sm sm:text-base flex-1 pr-4">
              {option.text}
            </span>
            
            <div className="flex space-x-2">
              <button
                onClick={() => handleResponse(option.id, 'like')}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-md"
                style={
                  responses[option.id] === 'like'
                    ? {
                        background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
                        color: 'white',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                      }
                    : {
                        backgroundColor: theme.colors[100],
                        color: theme.colors[400],
                        border: `2px solid ${theme.colors[200]}`
                      }
                }
                onMouseEnter={(e) => {
                  if (responses[option.id] !== 'like') {
                    e.currentTarget.style.backgroundColor = theme.colors[200];
                    e.currentTarget.style.color = theme.colors[600];
                  }
                }}
                onMouseLeave={(e) => {
                  if (responses[option.id] !== 'like') {
                    e.currentTarget.style.backgroundColor = theme.colors[100];
                    e.currentTarget.style.color = theme.colors[400];
                  }
                }}
              >
                <ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              
              <button
                onClick={() => handleResponse(option.id, 'unlike')}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-md"
                style={
                  responses[option.id] === 'unlike'
                    ? {
                        background: 'linear-gradient(to right, #ef4444, #dc2626)',
                        color: 'white',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                      }
                    : {
                        backgroundColor: theme.colors[100],
                        color: theme.colors[400],
                        border: `2px solid ${theme.colors[200]}`
                      }
                }
                onMouseEnter={(e) => {
                  if (responses[option.id] !== 'unlike') {
                    e.currentTarget.style.backgroundColor = theme.colors[200];
                    e.currentTarget.style.color = '#dc2626';
                  }
                }}
                onMouseLeave={(e) => {
                  if (responses[option.id] !== 'unlike') {
                    e.currentTarget.style.backgroundColor = theme.colors[100];
                    e.currentTarget.style.color = theme.colors[400];
                  }
                }}
              >
                <ThumbsDown className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {Object.keys(responses).length > 0 && (
        <div className="mt-6 p-4 rounded-xl border" style={{
          backgroundColor: theme.colors[50],
          borderColor: theme.colors[200]
        }}>
          <h4 className="font-bold text-gray-900 mb-2">Your Responses:</h4>
          <div className="space-y-1 text-sm">
            {Object.entries(responses).map(([optionId, response]) => {
              if (!response) return null;
              const option = question.options?.find(opt => opt.id === optionId);
              return (
                <div key={optionId} className="flex items-center space-x-2">
                  {response === 'like' ? (
                    <ThumbsUp className="w-4 h-4" style={{ color: theme.colors[500] }} />
                  ) : (
                    <ThumbsDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className="text-gray-700">{option?.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};