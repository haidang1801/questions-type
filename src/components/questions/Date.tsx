import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface DateProps {
  question: Question;
  theme: ColorTheme;
}

export const Date: React.FC<DateProps> = ({ question, theme }) => {
  const [date, setDate] = useState('');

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
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="form-input"
        style={{
          borderColor: theme.colors[200],
          '--tw-ring-color': theme.colors[500]
        } as React.CSSProperties}
      />
    </div>
  );
};