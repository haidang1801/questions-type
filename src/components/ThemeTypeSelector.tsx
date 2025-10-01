import React from 'react';
import { Sparkles, Layout } from 'lucide-react';

interface ThemeTypeSelectorProps {
  selectedType: 'basic' | 'advance';
  onTypeChange: (type: 'basic' | 'advance') => void;
}

export const ThemeTypeSelector: React.FC<ThemeTypeSelectorProps> = ({ 
  selectedType, 
  onTypeChange 
}) => {
  return (
    <div className="mb-6">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-xl border border-white/50">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
            <Layout className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Chọn Kiểu Template
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Chọn giữa template cơ bản hoặc nâng cao
            </p>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={() => onTypeChange('basic')}
            className={`flex-1 p-4 rounded-xl transition-all duration-300 border-2 ${
              selectedType === 'basic'
                ? 'bg-blue-50 border-blue-500 shadow-lg scale-105'
                : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Layout className={`w-5 h-5 ${selectedType === 'basic' ? 'text-blue-600' : 'text-gray-500'}`} />
              <span className={`font-bold ${selectedType === 'basic' ? 'text-blue-700' : 'text-gray-700'}`}>
                Basic
              </span>
            </div>
            <p className={`text-xs mt-1 ${selectedType === 'basic' ? 'text-blue-600' : 'text-gray-500'}`}>
              Template cơ bản
            </p>
          </button>
          
          <button
            onClick={() => onTypeChange('advance')}
            className={`flex-1 p-4 rounded-xl transition-all duration-300 border-2 ${
              selectedType === 'advance'
                ? 'bg-purple-50 border-purple-500 shadow-lg scale-105'
                : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Sparkles className={`w-5 h-5 ${selectedType === 'advance' ? 'text-purple-600' : 'text-gray-500'}`} />
              <span className={`font-bold ${selectedType === 'advance' ? 'text-purple-700' : 'text-gray-700'}`}>
                Advance
              </span>
            </div>
            <p className={`text-xs mt-1 ${selectedType === 'advance' ? 'text-purple-600' : 'text-gray-500'}`}>
              Template nâng cao
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};