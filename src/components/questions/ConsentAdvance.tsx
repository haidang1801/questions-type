import React, { useState } from 'react';
import { Shield, Check, AlertCircle } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ConsentAdvanceProps {
  question: Question;
  theme: ColorTheme;
}

export const ConsentAdvance: React.FC<ConsentAdvanceProps> = ({ question, theme }) => {
  const [agreed, setAgreed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      {/* Header with Shield Icon */}
      <div className="flex items-center space-x-3 mb-6">
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${theme.colors[500]}, ${theme.colors[600]})`
          }}
        >
          <Shield className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">Privacy & Consent</h3>
          <p className="text-sm text-gray-600">Your agreement is required to continue</p>
        </div>
      </div>

      {/* Main Consent Area */}
      <div 
        className="relative p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer"
        style={{
          backgroundColor: agreed ? theme.colors[50] : 'white',
          borderColor: agreed ? theme.colors[500] : isHovered ? theme.colors[300] : theme.colors[200],
          boxShadow: agreed ? '0 10px 25px rgba(0,0,0,0.1)' : '0 4px 6px rgba(0,0,0,0.05)'
        }}
        onClick={() => setAgreed(!agreed)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-start space-x-4">
          {/* Custom Checkbox */}
          <div className="flex-shrink-0 mt-1">
            <div 
              className="w-6 h-6 rounded-lg border-3 flex items-center justify-center transition-all duration-300"
              style={{
                backgroundColor: agreed ? theme.colors[500] : 'white',
                borderColor: agreed ? theme.colors[500] : isHovered ? theme.colors[400] : theme.colors[300],
                transform: agreed ? 'scale(1.1)' : 'scale(1)'
              }}
            >
              {agreed && (
                <Check className="w-4 h-4 text-white animate-pulse" />
              )}
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 mb-2">{question.title}</h4>
            {question.description && (
              <p className="text-gray-700 leading-relaxed">{question.description}</p>
            )}
          </div>
        </div>
        
        {/* Animated Border Effect */}
        {agreed && (
          <div 
            className="absolute inset-0 rounded-2xl border-2 animate-pulse"
            style={{
              borderColor: theme.colors[400],
              background: `linear-gradient(135deg, ${theme.colors[500]}10, ${theme.colors[600]}10)`
            }}
          />
        )}
      </div>

      {/* Status Indicator */}
      <div className="mt-4 flex items-center justify-center">
        {agreed ? (
          <div 
            className="flex items-center space-x-2 px-4 py-2 rounded-full font-medium"
            style={{
              backgroundColor: theme.colors[100],
              color: theme.colors[700],
              border: `1px solid ${theme.colors[200]}`
            }}
          >
            <Check className="w-4 h-4" />
            <span>Consent Given</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2 px-4 py-2 rounded-full font-medium bg-gray-100 text-gray-600 border border-gray-200">
            <AlertCircle className="w-4 h-4" />
            <span>Consent Required</span>
          </div>
        )}
      </div>

      {/* Legal Notice */}
      <div className="mt-4 p-3 rounded-xl bg-gray-50 border border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          🔒 Your privacy is protected. You can withdraw consent at any time.
        </p>
      </div>
    </div>
  );
};