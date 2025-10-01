import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface StarRatingAdvanceProps {
  question: Question;
  theme: ColorTheme;
}

export const StarRatingAdvance: React.FC<StarRatingAdvanceProps> = ({ question, theme }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const maxRating = question.max || 5;
  
  // Emoji faces for different ratings
  const emojiRatings = ['😞', '😕', '😐', '😊', '😍'];
  const ratingLabels = ['Very Poor', 'Poor', 'Average', 'Good', 'Excellent'];
  
  const getCurrentEmoji = () => {
    const currentRating = hover || rating;
    if (currentRating === 0) return '😐';
    return emojiRatings[Math.min(currentRating - 1, emojiRatings.length - 1)];
  };
  
  const getCurrentLabel = () => {
    const currentRating = hover || rating;
    if (currentRating === 0) return 'No rating';
    return ratingLabels[Math.min(currentRating - 1, ratingLabels.length - 1)];
  };

  return (
    <div 
      className="question-card text-center"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      
      {/* Large Emoji Display */}
      <div className="mb-6">
        <div 
          className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full flex items-center justify-center text-4xl sm:text-5xl transition-all duration-300 shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${theme.colors[100]}, ${theme.colors[200]})`,
            border: `3px solid ${theme.colors[300]}`
          }}
        >
          {getCurrentEmoji()}
        </div>
        <p 
          className="mt-3 text-lg font-bold"
          style={{ color: theme.colors[700] }}
        >
          {getCurrentLabel()}
        </p>
      </div>

      {/* Interactive Rating Bar */}
      <div className="mb-6">
        <div 
          className="relative h-4 rounded-full mx-auto max-w-xs overflow-hidden shadow-inner"
          style={{ backgroundColor: theme.colors[200] }}
        >
          <div
            className="h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${((hover || rating) / maxRating) * 100}%`,
              background: `linear-gradient(to right, ${theme.colors[400]}, ${theme.colors[500]})`
            }}
          />
          
          {/* Rating Points */}
          <div className="absolute inset-0 flex justify-between items-center px-2">
            {[...Array(maxRating)].map((_, index) => (
              <button
                key={index}
                onClick={() => setRating(index + 1)}
                onMouseEnter={() => setHover(index + 1)}
                onMouseLeave={() => setHover(0)}
                className="w-6 h-6 rounded-full border-2 border-white transition-all duration-200 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{
                  backgroundColor: index < (hover || rating) ? theme.colors[500] : 'white',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  '--tw-ring-color': theme.colors[500]
                } as React.CSSProperties}
              >
                <span className="sr-only">Rate {index + 1} stars</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Rating Scale Labels */}
        <div className="flex justify-between text-xs text-gray-500 mt-2 max-w-xs mx-auto">
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
        </div>
      </div>

      {/* Rating Summary */}
      {rating > 0 && (
        <div 
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium"
          style={{
            backgroundColor: theme.colors[100],
            color: theme.colors[800],
            border: `1px solid ${theme.colors[200]}`
          }}
        >
          <span className="text-lg">{getCurrentEmoji()}</span>
          <span>You rated: {rating} out of {maxRating}</span>
        </div>
      )}
    </div>
  );
};