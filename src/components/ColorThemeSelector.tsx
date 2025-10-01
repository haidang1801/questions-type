import React from 'react';
import { ColorTheme, colorThemes } from '../types/Theme';
import { Palette, Check, Circle, Zap } from 'lucide-react';

interface ColorThemeSelectorProps {
  selectedTheme: ColorTheme;
  onThemeChange: (theme: ColorTheme) => void;
  compact?: boolean;
  colorStyle?: 'solid' | 'gradient';
  onColorStyleChange?: (style: 'solid' | 'gradient') => void;
}

export const ColorThemeSelector: React.FC<ColorThemeSelectorProps> = ({ 
  selectedTheme, 
  onThemeChange,
  compact = false,
  colorStyle = 'gradient',  
  onColorStyleChange
}) => {
  // 10 solid colors as specified
  const solidColors = [
    { 
      id: 'solid-default', 
      name: 'Default', 
      colors: { 
        50: '#F8F9FA', 100: '#F1F3F4', 200: '#E8EAED', 300: '#DADCE0', 400: '#BDC1C6', 
        500: '#5F6368', 600: '#3C4043', 700: '#202124', 800: '#1A1A1A', 900: '#000000' 
      } 
    },
    { 
      id: 'solid-purple', 
      name: 'Purple', 
      colors: { 
        50: '#F3E8FF', 100: '#E9D5FF', 200: '#D8B4FE', 300: '#C084FC', 400: '#A855F7', 
        500: '#9333EA', 600: '#7C3AED', 700: '#6B21A8', 800: '#581C87', 900: '#4C1D95' 
      } 
    },
    { 
      id: 'solid-pink', 
      name: 'Pink', 
      colors: { 
        50: '#FDF2F8', 100: '#FCE7F3', 200: '#FBCFE8', 300: '#F9A8D4', 400: '#F472B6', 
        500: '#EC4899', 600: '#DB2777', 700: '#BE185D', 800: '#9D174D', 900: '#831843' 
      } 
    },
    { 
      id: 'solid-orange', 
      name: 'Orange', 
      colors: { 
        50: '#FFF7ED', 100: '#FFEDD5', 200: '#FED7AA', 300: '#FDBA74', 400: '#FB923C', 
        500: '#F97316', 600: '#EA580C', 700: '#C2410C', 800: '#9A3412', 900: '#7C2D12' 
      } 
    },
    { 
      id: 'solid-green', 
      name: 'Green', 
      colors: { 
        50: '#F0FDF4', 100: '#DCFCE7', 200: '#BBF7D0', 300: '#86EFAC', 400: '#4ADE80', 
        500: '#22C55E', 600: '#16A34A', 700: '#15803D', 800: '#166534', 900: '#14532D' 
      } 
    },
    { 
      id: 'solid-teal', 
      name: 'Teal', 
      colors: { 
        50: '#F0FDFA', 100: '#CCFBF1', 200: '#99F6E4', 300: '#5EEAD4', 400: '#2DD4BF', 
        500: '#14B8A6', 600: '#0D9488', 700: '#0F766E', 800: '#115E59', 900: '#134E4A' 
      } 
    },
    { 
      id: 'solid-yellow', 
      name: 'Yellow', 
      colors: { 
        50: '#FFFBEB', 100: '#FEF3C7', 200: '#FDE68A', 300: '#FCD34D', 400: '#FBBF24', 
        500: '#F59E0B', 600: '#D97706', 700: '#B45309', 800: '#92400E', 900: '#78350F' 
      } 
    },
    { 
      id: 'solid-red', 
      name: 'Red', 
      colors: { 
        50: '#FEF2F2', 100: '#FEE2E2', 200: '#FECACA', 300: '#FCA5A5', 400: '#F87171', 
        500: '#EF4444', 600: '#DC2626', 700: '#B91C1C', 800: '#991B1B', 900: '#7F1D1D' 
      } 
    },
    { 
      id: 'solid-blue', 
      name: 'Blue', 
      colors: { 
        50: '#EFF6FF', 100: '#DBEAFE', 200: '#BFDBFE', 300: '#93C5FD', 400: '#60A5FA', 
        500: '#3B82F6', 600: '#2563EB', 700: '#1D4ED8', 800: '#1E40AF', 900: '#1E3A8A' 
      } 
    },
    { 
      id: 'solid-violet', 
      name: 'Violet', 
      colors: { 
        50: '#F5F3FF', 100: '#EDE9FE', 200: '#DDD6FE', 300: '#C4B5FD', 400: '#A78BFA', 
        500: '#8B5CF6', 600: '#7C3AED', 700: '#6D28D9', 800: '#5B21B6', 900: '#4C1D95' 
      } 
    }
  ];

  if (compact) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/50">
        <div className="flex flex-col items-center space-y-4">
          {/* Color Style Toggle */}
          {onColorStyleChange && (
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-600">Style:</span>
              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => onColorStyleChange('solid')}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    colorStyle === 'solid'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Circle className="w-4 h-4" />
                  <span>Solid</span>
                </button>
                <button
                  onClick={() => onColorStyleChange('gradient')}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    colorStyle === 'gradient'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>Gradient</span>
                </button>
              </div>
            </div>
          )}
          
          {/* Color Theme Selection */}
          <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Palette className="w-5 h-5 text-gray-600" />
            <span className="text-base font-semibold text-gray-700">Choose Color Theme:</span>
          </div>
          <div className="flex space-x-2">
            {(colorStyle === 'solid' ? solidColors : colorThemes).map((theme) => (
              <button
                key={theme.id}
                onClick={() => onThemeChange(theme)}
                className={`relative w-10 h-10 rounded-full transition-all duration-300 transform hover:scale-110 ${
                  selectedTheme.id === theme.id 
                    ? 'ring-3 ring-offset-2 ring-blue-500 scale-110' 
                    : 'hover:shadow-lg'
                }`}
                title={theme.name}
              >
                {/* Color Preview */}
                <div 
                  className="w-full h-full rounded-full border-2 border-white shadow-md"
                  style={{
                    backgroundColor: theme.colors[500],
                    background: colorStyle === 'gradient' && !theme.id.startsWith('solid-')
                      ? `linear-gradient(135deg, ${theme.colors[400] || theme.colors[500]} 0%, ${theme.colors[600] || theme.colors[500]} 100%)`
                      : undefined
                  }}
                />
                
                {/* Selection Indicator */}
                {selectedTheme.id === theme.id && (
                  <div className="absolute inset-0 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white drop-shadow-lg" />
                  </div>
                )}
              </button>
            ))}
          </div>
          </div>
        </div>
        
        {/* Current Theme Name */}
        <div className="text-center mt-2">
          <span className="text-sm font-medium text-gray-600">
            Current: <span className="font-bold" style={{ color: selectedTheme.colors[600] }}>{selectedTheme.name}</span> 
            <span className="text-xs text-gray-500 ml-1">({colorStyle})</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8 sm:mb-12">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-xl border border-white/50">
        <div className="flex items-center space-x-3 mb-4 sm:mb-6">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
            <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900">
              Chọn Theme Màu Sắc
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Chọn một theme để xem tất cả question types với màu sắc tương ứng
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {(colorStyle === 'solid' ? solidColors : colorThemes).map((theme) => (
            <button
              key={theme.id}
              onClick={() => onThemeChange(theme)}
              className={`relative group transition-all duration-300 transform hover:scale-105 ${
                selectedTheme.id === theme.id 
                  ? 'ring-4 ring-offset-2 ring-blue-500 scale-105' 
                  : 'hover:shadow-xl'
              }`}
            >
              {/* Color Preview Card */}
              <div className="relative overflow-hidden rounded-xl shadow-lg">
                {/* Main Color Background */}
                <div 
                  className="w-full h-16 sm:h-20"
                  style={{
                    background: colorStyle === 'solid' || theme.id.startsWith('solid-')
                      ? theme.colors[500] 
                      : `linear-gradient(135deg, ${theme.colors[400]} 0%, ${theme.colors[600]} 100%)`
                  }}
                />
                
                {/* Color Swatches */}
                {colorStyle === 'gradient' && !theme.id.startsWith('solid-') && (
                  <div className="absolute bottom-2 left-2 right-2 flex space-x-1">
                    <div 
                      className="w-3 h-3 rounded-full border border-white/50"
                      style={{ backgroundColor: theme.colors[300] }}
                    />
                    <div 
                      className="w-3 h-3 rounded-full border border-white/50"
                      style={{ backgroundColor: theme.colors[500] }}
                    />
                    <div 
                      className="w-3 h-3 rounded-full border border-white/50"
                      style={{ backgroundColor: theme.colors[700] }}
                    />
                  </div>
                )}
                
                {/* Gradient Overlay */}
                {colorStyle === 'gradient' && !theme.id.startsWith('solid-') && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                )}
              </div>
              
              {/* Theme Name */}
              <div className="mt-2 text-center">
                <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                  {theme.name}
                </p>
                {colorStyle === 'gradient' && !theme.id.startsWith('solid-') && (
                  <div className="flex justify-center mt-1">
                    <div className="flex space-x-1">
                      {[theme.colors[400], theme.colors[500], theme.colors[600]].map((color, index) => (
                        <div
                          key={index}
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Selection Indicator */}
              {selectedTheme.id === theme.id && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              
              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          ))}
        </div>
        
        {/* Current Theme Info */}
        <div className="mt-4 sm:mt-6 p-4 rounded-xl border" style={{
          backgroundColor: selectedTheme.colors[50],
          borderColor: selectedTheme.colors[200]
        }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-500">
                Theme hiện tại:
              </p>
              <p className="font-bold text-gray-700">{selectedTheme.name}</p>
            </div>
            <div className="flex space-x-2">
              {colorStyle === 'solid' || selectedTheme.id.startsWith('solid-') ? (
                <div
                  className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: selectedTheme.colors[500] }}
                />
              ) : (
                [selectedTheme.colors[300], selectedTheme.colors[500], selectedTheme.colors[700]].map((color, index) => (
                  <div
                    key={index}
                    className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                ))
              )}
            </div>
          </div>
          
          {/* Color Codes */}
          {colorStyle === 'gradient' && !selectedTheme.id.startsWith('solid-') && (
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div
                  className="w-full h-4 rounded mb-1"
                  style={{ backgroundColor: selectedTheme.colors[300] }}
                />
                <span className="text-gray-600">Light</span>
              </div>
              <div className="text-center">
                <div 
                  className="w-full h-4 rounded mb-1"
                  style={{ backgroundColor: selectedTheme.colors[500] }}
                />
                <span className="text-gray-600">Primary</span>
              </div>
              <div className="text-center">
                <div 
                  className="w-full h-4 rounded mb-1"
                  style={{ backgroundColor: selectedTheme.colors[700] }}
                />
                <span className="text-gray-600">Dark</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};