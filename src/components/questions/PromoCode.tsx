import React, { useState } from 'react';
import { Tag, Check, X } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface PromoCodeProps {
  question: Question;
  theme: ColorTheme;
}

export const PromoCode: React.FC<PromoCodeProps> = ({ question, theme }) => {
  const [promoCode, setPromoCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  const handleApply = () => {
    // Simulate promo code validation
    if (promoCode.toLowerCase() === 'save20' || promoCode.toLowerCase() === 'welcome') {
      setStatus('valid');
    } else {
      setStatus('invalid');
    }
  };

  const getStatusIcon = () => {
    if (status === 'valid') return <Check className="w-4 h-4 text-green-600" />;
    if (status === 'invalid') return <X className="w-4 h-4 text-red-600" />;
    return <Tag className="w-4 h-4" style={{ color: theme.colors[400] }} />;
  };

  const getStatusMessage = () => {
    if (status === 'valid') return <span className="text-green-600 text-sm">Mã giảm giá hợp lệ!</span>;
    if (status === 'invalid') return <span className="text-red-600 text-sm">Mã giảm giá không hợp lệ</span>;
    return null;
  };

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      {question.description && (
        <p className="text-gray-600 mb-4 text-sm sm:text-base">{question.description}</p>
      )}
      <div className="space-y-3">
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {getStatusIcon()}
            </div>
            <input
              type="text"
              value={promoCode}
              onChange={(e) => {
                setPromoCode(e.target.value);
                setStatus('idle');
              }}
              placeholder="Nhập mã giảm giá"
              className="form-input pl-10"
              style={{
                borderColor: status === 'valid' ? '#10b981' : 
                           status === 'invalid' ? '#ef4444' : theme.colors[200],
                '--tw-ring-color': status === 'valid' ? '#10b981' : 
                                 status === 'invalid' ? '#ef4444' : theme.colors[500]
              } as React.CSSProperties}
            />
          </div>
          <button
            onClick={handleApply}
            disabled={!promoCode.trim()}
            className="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base font-bold rounded-xl text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`,
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
          >
            Áp dụng
          </button>
        </div>
        {getStatusMessage()}
        <div className="text-xs sm:text-sm text-gray-500">
          <p>Gợi ý: Thử "SAVE20" hoặc "WELCOME"</p>
        </div>
      </div>
    </div>
  );
};