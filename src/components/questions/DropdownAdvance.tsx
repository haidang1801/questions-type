import React, { useState } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface DropdownAdvanceProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}

export const DropdownAdvance: React.FC<DropdownAdvanceProps> = ({ question, theme }) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOptions = question.options?.filter(option =>
    option.text.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const selectedOptionText = question.options?.find(opt => opt.id === selectedOption)?.text;

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      
      <div className="relative">
        {/* Main Dropdown Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-4 text-left flex items-center justify-between rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl"
          style={{
            backgroundColor: selectedOption ? theme.colors[50] : 'white',
            borderColor: isOpen ? theme.colors[500] : theme.colors[200],
            border: `3px solid`,
            color: selectedOption ? theme.colors[700] : '#6b7280'
          }}
        >
          <div className="flex items-center space-x-3">
            {selectedOption && (
              <div 
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: theme.colors[500] }}
              >
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
            <span className={`font-medium ${selectedOption ? 'text-gray-900' : 'text-gray-500'}`}>
              {selectedOptionText || 'Select an option...'}
            </span>
          </div>
          
          <ChevronDown 
            className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            style={{ color: theme.colors[500] }}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div 
            className="absolute z-20 w-full mt-2 bg-white border-3 rounded-2xl shadow-2xl overflow-hidden"
            style={{ borderColor: theme.colors[200] }}
          >
            {/* Search Bar */}
            <div className="p-3 border-b" style={{ borderColor: theme.colors[100] }}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search options..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border-2 focus:outline-none transition-all"
                  style={{
                    borderColor: theme.colors[200],
                    '--tw-ring-color': theme.colors[500]
                  } as React.CSSProperties}
                />
              </div>
            </div>
            
            {/* Options List */}
            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setSelectedOption(option.id);
                      setIsOpen(false);
                      setSearchTerm('');
                    }}
                    className="w-full px-4 py-3 text-left transition-all duration-200 flex items-center space-x-3 group"
                    style={{
                      backgroundColor: selectedOption === option.id ? theme.colors[50] : 'white',
                      borderBottom: index < filteredOptions.length - 1 ? `1px solid ${theme.colors[100]}` : 'none'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedOption !== option.id) {
                        e.currentTarget.style.backgroundColor = theme.colors[25] || theme.colors[50];
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedOption !== option.id) {
                        e.currentTarget.style.backgroundColor = 'white';
                      }
                    }}
                  >
                    <div 
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all"
                      style={{
                        borderColor: selectedOption === option.id ? theme.colors[500] : theme.colors[300],
                        backgroundColor: selectedOption === option.id ? theme.colors[500] : 'transparent'
                      }}
                    >
                      {selectedOption === option.id && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span 
                      className="font-medium flex-1"
                      style={{
                        color: selectedOption === option.id ? theme.colors[700] : '#374151'
                      }}
                    >
                      {option.text}
                    </span>
                  </button>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-gray-500">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No options found</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Selection Summary */}
      {selectedOption && (
        <div 
          className="mt-4 p-3 rounded-xl border flex items-center space-x-2"
          style={{
            backgroundColor: theme.colors[50],
            borderColor: theme.colors[200]
          }}
        >
          <Check className="w-5 h-5" style={{ color: theme.colors[500] }} />
          <span className="font-medium" style={{ color: theme.colors[700] }}>
            Selected: {selectedOptionText}
          </span>
        </div>
      )}
    </div>
  );
};