import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface NumberProps {
  question: Question;
  theme: ColorTheme;
}

export const Number: React.FC<NumberProps> = ({ question, theme }) => {
  const [number, setNumber] = useState('');

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        min={question.min}
        max={question.max}
        className="form-input"
        style={{
          borderColor: theme.colors[200],
          '--tw-ring-color': theme.colors[500]
        } as React.CSSProperties}
        placeholder="Enter a number"
      />
    </div>
  );
};