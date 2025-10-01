import React, { useState } from "react";
import { Question } from "../../types/Question";
import { ColorTheme } from "../../types/Theme";

interface SingleChoiceProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: "solid" | "gradient";
}

export const SingleChoice: React.FC<SingleChoiceProps> = ({
  question,
  theme,
  colorStyle = "gradient",
}) => {
  const [selectedOption, setSelectedOption] = useState<string>("");
  console.log({
    question,
    theme,
    colorStyle,
  });
  return (
    <div
      className="question-card"
      style={{
        background:
          colorStyle === "solid"
            ? theme.colors[50]
            : `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200],
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      {question.description && (
        <p className="text-gray-600 mb-4">{question.description}</p>
      )}
      <div className="space-y-2">
        {question.options?.map((option) => (
          <label
            key={option.id}
            className="radio-option"
            style={{
              borderColor:
                selectedOption === option.id
                  ? theme.colors[500]
                  : "transparent",
            }}
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option.id}
              checked={selectedOption === option.id}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="w-4 h-4 focus:ring-2"
              style={
                {
                  color: theme.colors[500],
                  borderColor: theme.colors[300],
                  "--tw-ring-color": theme.colors[500],
                } as React.CSSProperties
              }
            />
            <span className="text-gray-900 font-medium">{option.text}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
