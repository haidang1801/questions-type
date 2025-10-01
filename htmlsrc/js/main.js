// Main application logic
let currentTheme = colorThemes[0];
let currentThemeType = 'basic';
let currentColorStyle = 'gradient';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  renderColorThemeSelector();
  renderThemeTypeSelector();
  renderQuestions();
  setupEventListeners();
});

// Render theme type selector
function renderThemeTypeSelector() {
  const container = document.getElementById('theme-type-selector');

  container.innerHTML = `
    <div class="mb-6">
      <div class="bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-xl border border-white/50">
        <div class="flex items-center space-x-3 mb-4">
          <div class="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"></path>
            </svg>
          </div>
          <div>
            <h2 class="text-lg sm:text-xl font-bold text-gray-900">
              Chọn Kiểu Template
            </h2>
            <p class="text-sm sm:text-base text-gray-600">
              Chọn giữa template cơ bản hoặc nâng cao
            </p>
          </div>
        </div>

        <div class="flex space-x-4">
          <button
            class="theme-type-button flex-1 p-4 rounded-xl transition-all duration-300 border-2 ${currentThemeType === 'basic' ? 'bg-blue-50 border-blue-500 shadow-lg scale-105' : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'}"
            data-type="basic"
          >
            <div class="flex items-center justify-center space-x-2">
              <svg class="w-5 h-5 ${currentThemeType === 'basic' ? 'text-blue-600' : 'text-gray-500'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"></path>
              </svg>
              <span class="font-bold ${currentThemeType === 'basic' ? 'text-blue-700' : 'text-gray-700'}">
                Basic
              </span>
            </div>
            <p class="text-xs mt-1 ${currentThemeType === 'basic' ? 'text-blue-600' : 'text-gray-500'}">
              Template cơ bản
            </p>
          </button>

          <button
            class="theme-type-button flex-1 p-4 rounded-xl transition-all duration-300 border-2 ${currentThemeType === 'advance' ? 'bg-purple-50 border-purple-500 shadow-lg scale-105' : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-md'}"
            data-type="advance"
          >
            <div class="flex items-center justify-center space-x-2">
              <svg class="w-5 h-5 ${currentThemeType === 'advance' ? 'text-purple-600' : 'text-gray-500'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
              </svg>
              <span class="font-bold ${currentThemeType === 'advance' ? 'text-purple-700' : 'text-gray-700'}">
                Advance
              </span>
            </div>
            <p class="text-xs mt-1 ${currentThemeType === 'advance' ? 'text-purple-600' : 'text-gray-500'}">
              Template nâng cao
            </p>
          </button>
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll('.theme-type-button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const newType = e.currentTarget.dataset.type;

      if (newType !== currentThemeType) {
        currentThemeType = newType;
        requestAnimationFrame(() => {
          renderThemeTypeSelector();
          renderQuestions();
        });
      }
    });
  });
}

// Debounce helper to prevent rapid re-renders
let renderTimeout;
function debouncedRender(fn, delay = 50) {
  clearTimeout(renderTimeout);
  renderTimeout = setTimeout(fn, delay);
}

// Render all questions
function renderQuestions() {
  const container = document.getElementById('questions-container');
  const renderer = new QuestionRenderer(currentTheme, currentThemeType === 'advance', currentColorStyle);

  // Add a transition class to prevent jarring content shifts
  container.style.opacity = '0.7';
  container.style.transition = 'opacity 0.15s ease';

  const questionsHtml = sampleQuestions.map((question, index) => {
    const headerStyle = currentColorStyle === 'solid'
      ? `background-color: ${currentTheme.colors[500]};`
      : `background: linear-gradient(to right, ${currentTheme.colors[500]}, ${currentTheme.colors[600]});`;

    const questionTypeDisplay = question.type.split('-').map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');

    return `
      <div class="rounded-3xl shadow-2xl border overflow-hidden transform transition-all duration-500 hover:scale-[1.02]"
        style="background-color: #FFFFFF; border-color: #E5E7EB;">
        <div class="px-3 sm:px-6 py-3 sm:py-4 relative overflow-hidden transition-all duration-500"
          style="${headerStyle}">
          <div class="flex items-center justify-between">
            <div class="relative z-10">
              <h2 class="text-sm sm:text-xl font-bold text-white drop-shadow-sm">
                ${index + 1}. ${questionTypeDisplay}
              </h2>
              <p class="text-white/90 text-xs sm:text-sm mt-1 font-semibold drop-shadow-sm">
                Interactive Preview
              </p>
            </div>
            <span class="relative z-10 px-3 sm:px-4 py-1 sm:py-2 bg-white/25 backdrop-blur-sm text-white rounded-full text-xs sm:text-sm font-bold border border-white/40 shadow-lg">
              ${question.required ? 'Required' : 'Optional'}
            </span>
          </div>
        </div>
        <div class="p-4 sm:p-8" style="background-color: #F9FAFB;">
          ${renderer.render(question)}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = questionsHtml;

  // Restore opacity after render
  requestAnimationFrame(() => {
    container.style.opacity = '1';
  });

  // Re-attach event listeners for interactive elements
  attachQuestionEventListeners();
}

// Attach event listeners to question elements
function attachQuestionEventListeners() {
  // Radio options
  document.querySelectorAll('.radio-option').forEach(label => {
    label.addEventListener('click', function() {
      const questionCard = this.closest('.question-card');
      questionCard.querySelectorAll('.radio-option').forEach(opt => {
        opt.style.borderColor = 'transparent';
      });
      this.style.borderColor = currentTheme.colors[500];
    });
  });

  // Advance single choice options
  document.querySelectorAll('.advance-option').forEach(btn => {
    btn.addEventListener('click', function() {
      const questionCard = this.closest('.question-card');
      const gradient = currentColorStyle === 'solid'
        ? currentTheme.colors[500]
        : `linear-gradient(135deg, ${currentTheme.colors[500]}, ${currentTheme.colors[600]})`;

      questionCard.querySelectorAll('.advance-option').forEach(opt => {
        opt.style.background = 'white';
        opt.style.color = '#374151';
        opt.style.border = `2px solid ${currentTheme.colors[200]}`;
        opt.style.transform = 'scale(1)';
        opt.querySelector('.check-icon').classList.add('hidden');
        opt.querySelector('div[class*="bottom-0"]').style.width = '0%';
      });

      this.style.background = gradient;
      this.style.color = 'white';
      this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
      this.style.transform = 'scale(1.02)';
      this.querySelector('.check-icon').classList.remove('hidden');
      this.querySelector('div[class*="bottom-0"]').style.width = '100%';
    });
  });

  // Checkbox options
  document.querySelectorAll('.checkbox-option').forEach(label => {
    const checkbox = label.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', function() {
      if (this.checked) {
        label.style.borderColor = currentTheme.colors[500];
        label.style.backgroundColor = currentTheme.colors[50];
      } else {
        label.style.borderColor = 'transparent';
        label.style.backgroundColor = 'white';
      }
    });
  });

  // Advance checkbox options
  document.querySelectorAll('.advance-checkbox-option').forEach(btn => {
    btn.addEventListener('click', function() {
      const isSelected = this.dataset.selected === 'true';
      const gradient = currentColorStyle === 'solid'
        ? currentTheme.colors[500]
        : `linear-gradient(135deg, ${currentTheme.colors[500]}, ${currentTheme.colors[600]})`;

      if (isSelected) {
        this.dataset.selected = 'false';
        this.style.background = 'white';
        this.style.color = '#374151';
        this.style.border = `2px solid ${currentTheme.colors[200]}`;
        this.querySelector('.check-icon').classList.add('hidden');
      } else {
        this.dataset.selected = 'true';
        this.style.background = gradient;
        this.style.color = 'white';
        this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        this.querySelector('.check-icon').classList.remove('hidden');
      }
    });
  });

  // Image choice cards
  document.querySelectorAll('.image-choice-card').forEach(card => {
    card.addEventListener('click', function() {
      const questionCard = this.closest('.question-card');
      questionCard.querySelectorAll('.image-choice-card').forEach(c => {
        c.style.border = '3px solid transparent';
        c.querySelector('.check-overlay').classList.add('hidden');
        c.querySelector('.check-overlay').classList.remove('flex');
      });

      this.style.border = `3px solid ${currentTheme.colors[500]}`;
      this.querySelector('.check-overlay').classList.remove('hidden');
      this.querySelector('.check-overlay').classList.add('flex');
    });
  });

  // Binary choice buttons
  document.querySelectorAll('.binary-option').forEach(btn => {
    btn.addEventListener('click', function() {
      const questionCard = this.closest('.question-card');
      const gradient = currentColorStyle === 'solid'
        ? currentTheme.colors[500]
        : `linear-gradient(to right, ${currentTheme.colors[500]}, ${currentTheme.colors[600]})`;

      questionCard.querySelectorAll('.binary-option').forEach(opt => {
        opt.style.background = 'white';
        opt.style.color = currentTheme.colors[700];
        opt.style.border = `2px solid ${currentTheme.colors[200]}`;
      });

      this.style.background = gradient;
      this.style.color = 'white';
      this.style.border = 'none';
    });
  });

  // Star rating
  document.querySelectorAll('.star').forEach(star => {
    star.addEventListener('mouseenter', function() {
      const rating = parseInt(this.dataset.rating);
      const questionCard = this.closest('.question-card');
      questionCard.querySelectorAll('.star').forEach((s, idx) => {
        if (idx < rating) {
          s.setAttribute('fill', currentTheme.colors[500]);
          s.setAttribute('stroke', currentTheme.colors[500]);
        } else {
          s.setAttribute('fill', 'none');
          s.setAttribute('stroke', currentTheme.colors[300]);
        }
      });
    });

    star.addEventListener('click', function() {
      const rating = parseInt(this.dataset.rating);
      const questionCard = this.closest('.question-card');
      questionCard.querySelectorAll('.star').forEach((s, idx) => {
        if (idx < rating) {
          s.setAttribute('fill', currentTheme.colors[500]);
          s.setAttribute('stroke', currentTheme.colors[500]);
        } else {
          s.setAttribute('fill', 'none');
          s.setAttribute('stroke', currentTheme.colors[300]);
        }
      });
      questionCard.dataset.selectedRating = rating;
    });
  });

  // NPS buttons
  document.querySelectorAll('.nps-button').forEach(btn => {
    btn.addEventListener('click', function() {
      const questionCard = this.closest('.question-card');
      const gradient = currentColorStyle === 'solid'
        ? currentTheme.colors[500]
        : `linear-gradient(to right, ${currentTheme.colors[500]}, ${currentTheme.colors[600]})`;

      questionCard.querySelectorAll('.nps-button').forEach(b => {
        b.style.background = 'white';
        b.style.color = currentTheme.colors[700];
        b.style.border = `2px solid ${currentTheme.colors[200]}`;
      });

      this.style.background = gradient;
      this.style.color = 'white';
      this.style.border = 'none';
    });
  });

  // Slider
  document.querySelectorAll('.slider-input').forEach(slider => {
    slider.addEventListener('input', function() {
      const valueDisplay = this.closest('.question-card').querySelector('.slider-value');
      if (valueDisplay) {
        valueDisplay.textContent = this.value;
      }
    });
  });
}

// Setup global event listeners
function setupEventListeners() {
  // Preview Survey button - update its style with current theme
  updatePreviewButton();
}

// Update preview button styling
function updatePreviewButton() {
  const previewBtn = document.getElementById('preview-survey-btn');
  if (previewBtn) {
    const gradient = currentColorStyle === 'solid'
      ? currentTheme.colors[500]
      : `linear-gradient(135deg, ${currentTheme.colors[500]}, ${currentTheme.colors[600]})`;

    previewBtn.style.background = gradient;
    previewBtn.style.setProperty('--tw-ring-color', currentTheme.colors[500]);

    previewBtn.onclick = () => {
      window.open('survey-preview.html', '_blank');
    };
  }
}
