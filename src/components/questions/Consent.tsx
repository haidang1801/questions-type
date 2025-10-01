import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ConsentProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const Consent: React.FC<ConsentProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [agreed, setAgreed] = useState(false);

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
      <label className="flex items-start space-x-3 cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="w-4 h-4 mt-1 rounded focus:ring-2"
          style={{
            color: theme.colors[500],
            borderColor: theme.colors[300],
            '--tw-ring-color': theme.colors[500]
          } as React.CSSProperties}
        />
        <div>
          <span className="text-gray-900 font-medium">{question.title}</span>
          {question.description && (
            <p className="text-gray-600 text-sm mt-1">{question.description}</p>
          )}
        </div>
      </label>
    </div>
  );
};