import React, { useState } from 'react';
import { sampleQuestions } from './data/sampleQuestions';
import { QuestionRenderer } from './components/QuestionRenderer';
import { ColorThemeSelector } from './components/ColorThemeSelector';
import { ThemeTypeSelector } from './components/ThemeTypeSelector';
import { SurveyPreview } from './components/SurveyPreview';
import { ColorTheme, colorThemes } from './types/Theme';
import { Eye } from 'lucide-react';

const getQuestionHeaderStyle = (type: string, theme: ColorTheme, colorStyle: 'solid' | 'gradient') => {
  return {
    background: colorStyle === 'solid' 
      ? theme.colors[500]
      : `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`
  };
};

function App() {
  const [selectedTheme, setSelectedTheme] = useState<ColorTheme>(colorThemes[0]);
  const [selectedThemeType, setSelectedThemeType] = useState<'basic' | 'advance'>('basic');
  const [colorStyle, setColorStyle] = useState<'solid' | 'gradient'>('gradient');
  const [showSurveyPreview, setShowSurveyPreview] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <div className="mb-6 sm:mb-12 text-center relative">
          <div className="relative rounded-2xl p-6 sm:p-8 shadow-xl border" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB' }}>
            <h1 className="text-2xl sm:text-4xl font-bold mb-2 sm:mb-4" style={{ color: '#111827' }}>
              Question Types Preview
            </h1>
            
            {/* Color Theme Selector - Replace description */}
            <div className="mb-4 sm:mb-6 flex justify-center">
              <ColorThemeSelector 
                selectedTheme={selectedTheme} 
                onThemeChange={setSelectedTheme} 
                compact={true}
                colorStyle={colorStyle}
                onColorStyleChange={setColorStyle}
              />
            </div>
          </div>
        </div>
        
        <ThemeTypeSelector 
          selectedType={selectedThemeType} 
          onTypeChange={setSelectedThemeType} 
        />
        
        
        {/* Preview Survey Button */}
        <div className="mb-8 sm:mb-12 text-center">
          <button
            onClick={() => setShowSurveyPreview(true)}
            className="inline-flex items-center space-x-3 px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-bold text-white transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 focus:ring-4 focus:ring-offset-2"
            style={{
              background: `linear-gradient(135deg, ${selectedTheme.colors[500]}, ${selectedTheme.colors[600]})`,
              '--tw-ring-color': selectedTheme.colors[500]
            } as React.CSSProperties}
          >
            <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-sm sm:text-lg">Preview Survey</span>
          </button>
        </div>
        
        <div className="space-y-6 sm:space-y-12">
          {sampleQuestions.map((question, index) => (
            <div key={question.id} className="rounded-3xl shadow-2xl border overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-3xl" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB' }}>
              <div 
                className="px-3 sm:px-6 py-3 sm:py-4 relative overflow-hidden transition-all duration-500"
                style={getQuestionHeaderStyle(question.type, selectedTheme, colorStyle)}
              >
                <div className="flex items-center justify-between">
                  <div className="relative z-10">
                    <h2 className="text-sm sm:text-xl font-bold text-white drop-shadow-sm">
                      {index + 1}. {question.type.split('-').map(word => 
                        word.charAt(0).toUpperCase() + word.slice(1)
                      ).join(' ')}
                    </h2>
                    <p className="text-white/90 text-xs sm:text-sm mt-1 font-semibold drop-shadow-sm">
                      Interactive Preview
                    </p>
                  </div>
                  <span className="relative z-10 px-3 sm:px-4 py-1 sm:py-2 bg-white/25 backdrop-blur-sm text-white rounded-full text-xs sm:text-sm font-bold border border-white/40 shadow-lg">
                    {question.required ? 'Required' : 'Optional'}
                  </span>
                </div>
              </div>
              <div className="p-4 sm:p-8" style={{ backgroundColor: '#F9FAFB' }}>
                <QuestionRenderer question={question} theme={selectedTheme} isAdvance={selectedThemeType === 'advance'} />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="rounded-3xl p-6 sm:p-8 shadow-2xl border" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB' }}>
            <p className="font-semibold text-sm sm:text-base" style={{ color: '#6B7280' }}>
              🎨 Designed with modern UI/UX principles • 📱 Fully responsive • ⚡ Interactive previews
            </p>
          </div>
        </div>
      </div>
      
      {/* Survey Preview Modal */}
      {showSurveyPreview && (
        <SurveyPreview 
          theme={selectedTheme}
          isAdvance={selectedThemeType === 'advance'}
          colorStyle={colorStyle}
          onClose={() => setShowSurveyPreview(false)}
        />
      )}
    </div>
  );
}

export default App;