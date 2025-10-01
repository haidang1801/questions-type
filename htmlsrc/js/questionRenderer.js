// Question Renderer - Generates HTML for different question types

class QuestionRenderer {
  constructor(theme, isAdvance = false, colorStyle = 'gradient') {
    this.theme = theme;
    this.isAdvance = isAdvance;
    this.colorStyle = colorStyle;
  }

  getBackgroundStyle() {
    if (this.colorStyle === 'solid') {
      return `background-color: ${this.theme.colors[50]};`;
    }
    return `background: linear-gradient(135deg, ${this.theme.colors[50]} 0%, ${this.theme.colors[100]} 100%);`;
  }

  getGradientBackground() {
    if (this.colorStyle === 'solid') {
      return this.theme.colors[500];
    }
    return `linear-gradient(135deg, ${this.theme.colors[500]}, ${this.theme.colors[600]})`;
  }

  render(question) {
    const methodName = this.camelCase(question.type);
    if (typeof this[methodName] === 'function') {
      return this[methodName](question);
    }
    return `<div class="question-card">Unsupported question type: ${question.type}</div>`;
  }

  camelCase(str) {
    return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
  }

  singleChoice(question) {
    if (this.isAdvance) {
      return this.singleChoiceAdvance(question);
    }

    const optionsHtml = question.options.map(option => `
      <label class="radio-option" style="border-color: transparent;" data-option-id="${option.id}">
        <input type="radio" name="question-${question.id}" value="${option.id}"
          class="w-4 h-4 focus:ring-2" style="color: ${this.theme.colors[500]}; border-color: ${this.theme.colors[300]};">
        <span class="text-gray-900 font-medium">${option.text}</span>
      </label>
    `).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 mb-4">${question.description}</p>` : ''}
        <div class="space-y-2">${optionsHtml}</div>
      </div>
    `;
  }

  singleChoiceAdvance(question) {
    const optionsHtml = question.options.map(option => `
      <button type="button" class="advance-option relative p-4 rounded-xl transition-all duration-300 text-left group hover:scale-105"
        data-option-id="${option.id}"
        style="background-color: white; color: #374151; border: 2px solid ${this.theme.colors[200]}; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <div class="flex items-center justify-between">
          <span class="font-medium">${option.text}</span>
          <div class="check-icon w-6 h-6 hidden">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>
        <div class="absolute bottom-0 left-0 h-1 rounded-b-xl transition-all duration-300" style="width: 0%; background-color: rgba(255,255,255,0.3);"></div>
      </button>
    `).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 mb-6">${question.description}</p>` : ''}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${optionsHtml}</div>
      </div>
    `;
  }

  multipleChoice(question) {
    if (this.isAdvance) {
      return this.multipleChoiceAdvance(question);
    }

    const optionsHtml = question.options.map(option => `
      <label class="checkbox-option" style="border-color: transparent;" data-option-id="${option.id}">
        <input type="checkbox" name="question-${question.id}" value="${option.id}"
          class="w-4 h-4 rounded focus:ring-2" style="color: ${this.theme.colors[500]}; border-color: ${this.theme.colors[300]};">
        <span class="text-gray-900 font-medium">${option.text}</span>
      </label>
    `).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 mb-4">${question.description}</p>` : ''}
        <div class="space-y-2">${optionsHtml}</div>
      </div>
    `;
  }

  multipleChoiceAdvance(question) {
    const optionsHtml = question.options.map(option => `
      <button type="button" class="advance-checkbox-option relative p-4 rounded-xl transition-all duration-300 text-left group hover:scale-105"
        data-option-id="${option.id}"
        style="background-color: white; color: #374151; border: 2px solid ${this.theme.colors[200]}; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <div class="flex items-center justify-between">
          <span class="font-medium">${option.text}</span>
          <div class="check-icon w-6 h-6 hidden">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>
      </button>
    `).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 mb-6">${question.description}</p>` : ''}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${optionsHtml}</div>
      </div>
    `;
  }

  imageChoice(question) {
    const optionsHtml = question.options.map(option => `
      <div class="image-choice-card" data-option-id="${option.id}" style="border: 3px solid transparent;">
        <img src="${option.image}" alt="${option.text}" class="w-full h-48 object-cover">
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
          <span class="text-white font-bold text-lg">${option.text}</span>
        </div>
        <div class="check-overlay absolute inset-0 hidden items-center justify-center" style="background: ${this.getGradientBackground()};">
          <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
      </div>
    `).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 mb-6">${question.description}</p>` : ''}
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">${optionsHtml}</div>
      </div>
    `;
  }

  binaryChoice(question) {
    if (this.isAdvance) {
      return this.binaryChoiceAdvance(question);
    }

    const optionsHtml = question.options.map(option => `
      <button type="button" class="binary-option flex-1 p-6 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
        data-option-id="${option.id}"
        style="background-color: white; color: ${this.theme.colors[700]}; border: 2px solid ${this.theme.colors[200]};">
        ${option.text}
      </button>
    `).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <div class="flex gap-4">${optionsHtml}</div>
      </div>
    `;
  }

  binaryChoiceAdvance(question) {
    return this.binaryChoice(question);
  }

  dropdown(question) {
    const optionsHtml = question.options.map(option =>
      `<option value="${option.id}">${option.text}</option>`
    ).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <select class="input-field" style="border-color: ${this.theme.colors[300]};">
          <option value="">Select an option...</option>
          ${optionsHtml}
        </select>
      </div>
    `;
  }

  consent(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <label class="flex items-center space-x-3 cursor-pointer">
          <input type="checkbox" class="w-5 h-5 rounded focus:ring-2" style="color: ${this.theme.colors[500]}; border-color: ${this.theme.colors[300]};">
          <span class="text-gray-900 font-medium text-lg">${question.title}</span>
        </label>
      </div>
    `;
  }

  shortAnswer(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <input type="text" placeholder="${question.placeholder || ''}" class="input-field"
          style="border-color: ${this.theme.colors[300]}; focus:border-color: ${this.theme.colors[500]};">
      </div>
    `;
  }

  longAnswer(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <textarea rows="5" placeholder="${question.placeholder || ''}" class="input-field"
          style="border-color: ${this.theme.colors[300]}; focus:border-color: ${this.theme.colors[500]}; resize: vertical;"></textarea>
      </div>
    `;
  }

  starRating(question) {
    const max = question.max || 5;
    const stars = Array.from({length: max}, (_, i) => `
      <svg class="star w-10 h-10 sm:w-12 sm:h-12" data-rating="${i + 1}" fill="none" stroke="${this.theme.colors[300]}" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
      </svg>
    `).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <div class="flex justify-center gap-2">${stars}</div>
      </div>
    `;
  }

  nps(question) {
    const min = question.min || 0;
    const max = question.max || 10;
    const buttons = Array.from({length: max - min + 1}, (_, i) => {
      const value = min + i;
      return `
        <button type="button" class="nps-button" data-value="${value}"
          style="background-color: white; color: ${this.theme.colors[700]}; border: 2px solid ${this.theme.colors[200]};">
          ${value}
        </button>
      `;
    }).join('');

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 mb-6">${question.description}</p>` : ''}
        <div class="flex flex-wrap justify-center gap-2">${buttons}</div>
        <div class="flex justify-between mt-4 text-sm text-gray-600">
          <span>Not at all likely</span>
          <span>Extremely likely</span>
        </div>
      </div>
    `;
  }

  slider(question) {
    const min = question.min || 0;
    const max = question.max || 100;
    const step = question.step || 1;

    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <div class="space-y-4">
          <input type="range" min="${min}" max="${max}" step="${step}" value="${min}"
            class="w-full h-2 rounded-full slider-input"
            style="accent-color: ${this.theme.colors[500]};">
          <div class="flex justify-between text-sm text-gray-600">
            <span>${min}</span>
            <span class="slider-value font-bold" style="color: ${this.theme.colors[600]};">${min}</span>
            <span>${max}</span>
          </div>
        </div>
      </div>
    `;
  }

  email(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <input type="email" placeholder="${question.placeholder || 'email@example.com'}" class="input-field"
          style="border-color: ${this.theme.colors[300]};">
      </div>
    `;
  }

  phoneNumber(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <input type="tel" placeholder="${question.placeholder || '+1 (555) 123-4567'}" class="input-field"
          style="border-color: ${this.theme.colors[300]};">
      </div>
    `;
  }

  date(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <input type="date" class="input-field" style="border-color: ${this.theme.colors[300]};">
      </div>
    `;
  }

  number(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        <input type="number" min="${question.min || 0}" max="${question.max || 100}" class="input-field"
          style="border-color: ${this.theme.colors[300]};">
      </div>
    `;
  }

  welcomeScreen(question) {
    return `
      <div class="question-card text-center" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title text-3xl sm:text-4xl mb-6">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 text-lg mb-8">${question.description}</p>` : ''}
        <button type="button" class="btn-primary" style="background: ${this.getGradientBackground()};">
          Get Started
        </button>
      </div>
    `;
  }

  statement(question) {
    return `
      <div class="question-card" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <h3 class="question-title">${question.title}</h3>
        ${question.description ? `<p class="text-gray-700 text-base leading-relaxed">${question.description}</p>` : ''}
      </div>
    `;
  }

  thankYou(question) {
    return `
      <div class="question-card text-center" style="${this.getBackgroundStyle()} border-color: ${this.theme.colors[200]};">
        <div class="mb-6">
          <svg class="w-20 h-20 mx-auto" fill="${this.theme.colors[500]}" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <h3 class="question-title text-3xl sm:text-4xl mb-6">${question.title}</h3>
        ${question.description ? `<p class="text-gray-600 text-lg">${question.description}</p>` : ''}
      </div>
    `;
  }
}
