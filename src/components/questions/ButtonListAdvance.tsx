import React, { useState } from 'react';
import { Star, TrendingUp } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ButtonListAdvanceProps {
  question: Question;
  theme: ColorTheme;
}

export const ButtonListAdvance: React.FC<ButtonListAdvanceProps> = ({ question, theme }) => {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [hoveredRating, setHoveredRating] = useState<Record<string, number>>({});

  const handleRating = (optionId: string, rating: number) => {
    setRatings(prev => ({ ...prev, [optionId]: rating }));
  };

  const ratingLabels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
  const ratingEmojis = ['😞', '😕', '😐', '😊', '😍'];
  const ratingColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#10b981'];

  const getAverageRating = () => {
    const ratingValues = Object.values(ratings);
    if (ratingValues.length === 0) return 0;
    return ratingValues.reduce((sum, rating) => sum + rating, 0) / ratingValues.length;
  };

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <div className="flex items-center space-x-3 mb-6">
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${theme.colors[500]}, ${theme.colors[600]})`
          }}
        >
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <h3 className="question-title mb-0">{question.title}</h3>
      </div>
      
      <div className="space-y-6">
        {question.options?.map((option) => {
          const currentRating = ratings[option.id] || 0;
          const currentHover = hoveredRating[option.id] || 0;
          const displayRating = currentHover || currentRating;
          
          return (
            <div key={option.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-gray-900">{option.text}</h4>
                {currentRating > 0 && (
                  <div 
                    className="flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: theme.colors[100],
                      color: theme.colors[700]
                    }}
                  >
                    <span>{ratingEmojis[currentRating - 1]}</span>
                    <span>{ratingLabels[currentRating - 1]}</span>
                  </div>
                )}
              </div>
              
              {/* Interactive Rating Bar */}
              <div className="relative">
                <div 
                  className="h-3 rounded-full overflow-hidden shadow-inner"
                  style={{ backgroundColor: theme.colors[200] }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${(displayRating / 5) * 100}%`,
                      backgroundColor: displayRating > 0 ? ratingColors[displayRating - 1] : theme.colors[300]
                    }}
                  />
                </div>
                
                {/* Rating Buttons */}
                <div className="flex justify-between mt-3">
                  {ratingLabels.map((label, index) => (
                    <button
                      key={index}
                      onClick={() => handleRating(option.id, index + 1)}
                      onMouseEnter={() => setHoveredRating(prev => ({ ...prev, [option.id]: index + 1 }))}
                      onMouseLeave={() => setHoveredRating(prev => ({ ...prev, [option.id]: 0 }))}
                      className="group relative transition-all duration-200"
                    >
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200 shadow-md hover:shadow-lg"
                        style={
                          currentRating === index + 1
                            ? {
                                backgroundColor: ratingColors[index],
                                color: 'white',
                                transform: 'scale(1.2)',
                                boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                              }
                            : currentHover === index + 1
                              ? {
                                  backgroundColor: ratingColors[index],
                                  color: 'white',
                                  transform: 'scale(1.1)'
                                }
                              : {
                                  backgroundColor: 'white',
                                  color: ratingColors[index],
                                  border: `2px solid ${ratingColors[index]}30`
                                }
                        }
                      >
                        {ratingEmojis[index]}
                      </div>
                      
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                        <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {label}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Overall Rating Summary */}
      {Object.keys(ratings).length > 0 && (
        <div 
          className="mt-8 p-4 rounded-2xl border-2"
          style={{
            backgroundColor: theme.colors[50],
            borderColor: theme.colors[200]
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Star className="w-6 h-6" style={{ color: theme.colors[500] }} />
              <div>
                <h4 className="font-bold text-gray-900">Overall Rating</h4>
                <p className="text-sm text-gray-600">Average across all items</p>
              </div>
            </div>
            <div className="text-right">
              <div 
                className="text-2xl font-bold"
                style={{ color: theme.colors[600] }}
              >
                {getAverageRating().toFixed(1)}/5
              </div>
              <div className="text-sm text-gray-500">
                {Object.keys(ratings).length} item{Object.keys(ratings).length !== 1 ? 's' : ''} rated
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};