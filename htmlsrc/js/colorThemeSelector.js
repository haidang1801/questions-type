// Track if selector is already initialized to prevent re-rendering
let selectorInitialized = false;

// Render color theme selector (compact version for header)
function renderColorThemeSelector() {
  const container = document.getElementById('theme-selector');

  const themesToShow = currentColorStyle === 'solid' ? solidColors : colorThemes;

  const colorCircles = themesToShow.map(theme => {
    const isSelected = currentTheme.id === theme.id;
    const bgStyle = currentColorStyle === 'gradient'
      ? `background: linear-gradient(135deg, ${theme.colors[400] || theme.colors[500]} 0%, ${theme.colors[600] || theme.colors[500]} 100%);`
      : `background-color: ${theme.colors[500]};`;

    return `
      <button
        class="theme-color-circle relative w-10 h-10 rounded-full transition-all duration-300 transform hover:scale-110 ${isSelected ? 'ring-3 ring-offset-2 ring-blue-500 scale-110' : 'hover:shadow-lg'}"
        data-theme-id="${theme.id}"
        title="${theme.name}"
      >
        <div class="w-full h-full rounded-full border-2 border-white shadow-md" style="${bgStyle}"></div>
        ${isSelected ? '<div class="absolute inset-0 rounded-full flex items-center justify-center"><svg class="w-4 h-4 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></div>' : ''}
      </button>
    `;
  }).join('');

  container.innerHTML = `
    <div class="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/50">
      <div class="flex flex-col items-center space-y-4">
        <!-- Color Style Toggle -->
        <div class="flex items-center space-x-3">
          <span class="text-sm font-medium text-gray-600">Style:</span>
          <div class="flex bg-gray-100 rounded-xl p-1">
            <button
              class="color-style-btn flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${currentColorStyle === 'solid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}"
              data-style="solid"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
              </svg>
              <span>Solid</span>
            </button>
            <button
              class="color-style-btn flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${currentColorStyle === 'gradient' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}"
              data-style="gradient"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              <span>Gradient</span>
            </button>
          </div>
        </div>

        <!-- Color Theme Selection -->
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
            </svg>
            <span class="text-base font-semibold text-gray-700">Choose Color Theme:</span>
          </div>
          <div class="flex space-x-2" id="theme-circles-container">
            ${colorCircles}
          </div>
        </div>
      </div>

      <!-- Current Theme Name -->
      <div class="text-center mt-2" id="current-theme-name">
        <span class="text-sm font-medium text-gray-600">
          Current: <span class="font-bold" style="color: ${currentTheme.colors[600]}">${currentTheme.name}</span>
          <span class="text-xs text-gray-500 ml-1">(${currentColorStyle})</span>
        </span>
      </div>
    </div>
  `;

  // Attach event listeners only once
  attachColorThemeListeners();
}

// Separate function to attach listeners
function attachColorThemeListeners() {
  const container = document.getElementById('theme-selector');

  // Theme color circle listeners
  container.querySelectorAll('.theme-color-circle').forEach(btn => {
    btn.addEventListener('click', handleThemeCircleClick);
  });

  // Color style button listeners
  container.querySelectorAll('.color-style-btn').forEach(btn => {
    btn.addEventListener('click', handleColorStyleClick);
  });
}

// Handle theme circle click
function handleThemeCircleClick(e) {
  e.preventDefault();
  const themeId = e.currentTarget.dataset.themeId;
  const themesToSearch = currentColorStyle === 'solid' ? solidColors : colorThemes;
  const newTheme = themesToSearch.find(t => t.id === themeId);

  if (newTheme && newTheme.id !== currentTheme.id) {
    currentTheme = newTheme;

    // Only update the circles and theme name, don't re-render everything
    updateThemeCircles();
    updateThemeName();
    renderQuestions();
    updatePreviewButton();
  }
}

// Handle color style click
function handleColorStyleClick(e) {
  e.preventDefault();
  const newStyle = e.currentTarget.dataset.style;

  if (newStyle !== currentColorStyle) {
    currentColorStyle = newStyle;
    // Reset to first theme when switching style
    currentTheme = currentColorStyle === 'solid' ? solidColors[0] : colorThemes[0];

    // Re-render selector since we're switching between solid/gradient
    renderColorThemeSelector();
    renderQuestions();
    updatePreviewButton();
  }
}

// Update only the theme circles without full re-render
function updateThemeCircles() {
  const circlesContainer = document.getElementById('theme-circles-container');
  if (!circlesContainer) return;

  const themesToShow = currentColorStyle === 'solid' ? solidColors : colorThemes;

  const colorCircles = themesToShow.map(theme => {
    const isSelected = currentTheme.id === theme.id;
    const bgStyle = currentColorStyle === 'gradient'
      ? `background: linear-gradient(135deg, ${theme.colors[400] || theme.colors[500]} 0%, ${theme.colors[600] || theme.colors[500]} 100%);`
      : `background-color: ${theme.colors[500]};`;

    return `
      <button
        class="theme-color-circle relative w-10 h-10 rounded-full transition-all duration-300 transform hover:scale-110 ${isSelected ? 'ring-3 ring-offset-2 ring-blue-500 scale-110' : 'hover:shadow-lg'}"
        data-theme-id="${theme.id}"
        title="${theme.name}"
      >
        <div class="w-full h-full rounded-full border-2 border-white shadow-md" style="${bgStyle}"></div>
        ${isSelected ? '<div class="absolute inset-0 rounded-full flex items-center justify-center"><svg class="w-4 h-4 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></div>' : ''}
      </button>
    `;
  }).join('');

  circlesContainer.innerHTML = colorCircles;

  // Re-attach listeners to new circles
  circlesContainer.querySelectorAll('.theme-color-circle').forEach(btn => {
    btn.addEventListener('click', handleThemeCircleClick);
  });
}

// Update only the theme name display
function updateThemeName() {
  const nameContainer = document.getElementById('current-theme-name');
  if (!nameContainer) return;

  nameContainer.innerHTML = `
    <span class="text-sm font-medium text-gray-600">
      Current: <span class="font-bold" style="color: ${currentTheme.colors[600]}">${currentTheme.name}</span>
      <span class="text-xs text-gray-500 ml-1">(${currentColorStyle})</span>
    </span>
  `;
}

// Solid color themes (10 colors as in React version)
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
