import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface StarRatingProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const StarRating: React.FC<StarRatingProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const maxRating = question.max || 5;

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
      <div className="flex space-x-1">
        {[...Array(maxRating)].map((_, index) => (
          <Star
            key={index}
            className="star"
            style={{
              fill: index < (hover || rating) ? theme.colors[500] : 'none',
              color: index < (hover || rating) ? theme.colors[500] : theme.colors[200]
            }}
            onClick={() => setRating(index + 1)}
            onMouseEnter={() => setHover(index + 1)}
            onMouseLeave={() => setHover(0)}
          />
        ))}
      </div>
      {rating > 0 && (
        <p 
          className="text-sm mt-3 font-bold px-3 py-2 rounded-lg border"
          style={{
            color: theme.colors[800],
            backgroundColor: theme.colors[100],
            borderColor: theme.colors[200]
          }}
        >
          You rated: {rating} out of {maxRating} stars
        </p>
      )}
    </div>
  );
};