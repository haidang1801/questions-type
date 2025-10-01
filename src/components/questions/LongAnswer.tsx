import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface LongAnswerProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const LongAnswer: React.FC<LongAnswerProps> = ({ question, theme, colorStyle = 'gradient' }) => {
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
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder={question.placeholder}
        rows={4}
        className="form-input resize-none"
        style={{
          borderColor: theme.colors[200],
          '--tw-ring-color': theme.colors[500]
        } as React.CSSProperties}
      />
    </div>
  );
};