import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ShortAnswerProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const ShortAnswer: React.FC<ShortAnswerProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [answer, setAnswer] = useState('');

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
      <input
        type="text"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder={question.placeholder}
        className="form-input"
        style={{
          borderColor: theme.colors[200],
          '--tw-ring-color': theme.colors[500]
        } as React.CSSProperties}
      />
    </div>
  );
};