import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface SliderProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const Slider: React.FC<SliderProps> = ({ question, theme, colorStyle = 'gradient' }) => {
  const [value, setValue] = useState((question.min || 0) + (question.max || 100) / 2);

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
      <div className="space-y-4">
        <input
          type="range"
          min={question.min || 0}
          max={question.max || 100}
          step={question.step || 1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-full h-4 rounded-xl appearance-none cursor-pointer slider"
          style={{
            background: colorStyle === 'solid'
              ? `linear-gradient(to right, ${theme.colors[500]} 0%, ${theme.colors[500]} ${((value - (question.min || 0)) / ((question.max || 100) - (question.min || 0))) * 100}%, ${theme.colors[200]} ${((value - (question.min || 0)) / ((question.max || 100) - (question.min || 0))) * 100}%, ${theme.colors[200]} 100%)`
              : `linear-gradient(to right, ${theme.colors[500]} 0%, ${theme.colors[600]} ${((value - (question.min || 0)) / ((question.max || 100) - (question.min || 0))) * 100}%, ${theme.colors[200]} ${((value - (question.min || 0)) / ((question.max || 100) - (question.min || 0))) * 100}%, ${theme.colors[200]} 100%)`
          }}
        />
        <div className="flex justify-between text-sm text-gray-600">
          <span>{question.min || 0}</span>
          <span 
            className="font-bold px-3 py-2 rounded-xl shadow-sm border"
            style={{
              color: theme.colors[800],
              backgroundColor: theme.colors[100],
              borderColor: theme.colors[200]
            }}
          >
            {value}
          </span>
          <span>{question.max || 100}</span>
        </div>
      </div>
    </div>
  );
};