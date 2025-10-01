import React from 'react';
import { Question, QuestionType } from '../types/Question';

interface SidebarProps {
  questions: Question[];
  selectedQuestionId: string | null;
  onQuestionSelect: (questionId: string) => void;
}

const questionTypeLabels: Record<QuestionType, string> = {
  'single-choice': 'Single Choice',
  'multiple-choice': 'Multiple Choice',
  'image-choice': 'Image Choice',
  'binary-choice': 'Binary Choice',
  'dropdown': 'Dropdown',
  'consent': 'Consent',
  'button-list': 'Button List',
  'matrix-grid': 'Matrix / Grid',
  'short-answer': 'Short Answer',
  'long-answer': 'Long Answer',
  'star-rating': 'Star Rating',
  'nps': 'NPS',
  'ranked-choice': 'Ranked Choice',
  'slider': 'Slider',
  'contact-info': 'Contact Info',
  'phone-number': 'Phone Number',
  'email': 'Email',
  'date': 'Date',
  'number': 'Number',
  'address': 'Address',
  'website': 'Website',
  'welcome-screen': 'Welcome Screen',
  'statement': 'Statement',
  'promo-code': 'Promo Code',
  'thank-you': 'Thank You',
  'like-unlike': 'Like / Unlike',
  'redirect-url': 'Redirect URL'
};

export const Sidebar: React.FC<SidebarProps> = ({ questions, selectedQuestionId, onQuestionSelect }) => {
  return (
    <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Question Types</h2>
      <div className="space-y-2">
        {questions.map((question) => (
          <button
            key={question.id}
            onClick={() => onQuestionSelect(question.id)}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              selectedQuestionId === question.id
                ? 'bg-primary-50 border border-primary-200 text-primary-700'
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            <div className="font-medium text-sm">
              {questionTypeLabels[question.type]}
            </div>
            <div className="text-xs text-gray-500 mt-1 truncate">
              {question.title}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};