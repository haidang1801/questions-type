# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A React-based survey/questionnaire preview system that demonstrates 27+ different question types with customizable themes and styling options. Built with Vite, TypeScript, React, and Tailwind CSS.

## Development Commands

- `npm run dev` - Start development server with hot reload
- `npm run build` - Type-check with TypeScript and build for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally

## Architecture Overview

### Theme System

The application features a sophisticated dual-theme system:

1. **Color Themes** - 10 predefined color palettes (`src/types/Theme.ts`):
   - Industry-specific themes: Default, Apparel, Beauty & Fitness, Food & Drink, Home & Garden, Health, Pets & Animals, Sports, Toys & Hobbies, Art & Entertainment
   - Each theme has a 50-900 color scale matching Tailwind's color system
   - Theme colors defined in both `src/types/Theme.ts` and `tailwind.config.js`

2. **Display Modes** (`isAdvance` prop):
   - **Basic Mode** - Traditional form-style questions with radio buttons, checkboxes, etc.
   - **Advance Mode** - Modern card-based interactive UI with enhanced animations and visual feedback
   - Components exist in pairs: e.g., `SingleChoice.tsx` and `SingleChoiceAdvance.tsx`

3. **Color Styles** (`colorStyle` prop):
   - `solid` - Single color backgrounds
   - `gradient` - Linear gradient backgrounds using theme colors

### Component Architecture

- **QuestionRenderer** (`src/components/QuestionRenderer.tsx`):
  - Central routing component that renders appropriate question component based on `question.type`
  - Handles switching between basic and advance variants
  - Passes theme and colorStyle props to all question components

- **Question Components** (`src/components/questions/`):
  - 27+ question types, many with both basic and advance variants
  - All components accept `question`, `theme`, and `colorStyle` props
  - Question types include: single-choice, multiple-choice, image-choice, binary-choice, dropdown, consent, button-list, matrix-grid, short-answer, long-answer, star-rating, NPS, ranked-choice, slider, contact-info, phone-number, email, date, number, address, website, welcome-screen, statement, promo-code, thank-you, like-unlike, redirect-url

- **App.tsx**:
  - Main application container showing all question types in a scrollable list
  - Provides theme selector and basic/advance mode toggle
  - Contains "Preview Survey" button that opens survey flow modal

- **SurveyPreview.tsx**:
  - Modal component demonstrating a multi-step survey flow
  - Includes navigation, progress bar, and question transitions
  - Shows how questions appear in an actual survey context

### Type System

- **Question** (`src/types/Question.ts`):
  - Interface defining question structure with optional fields for different question types
  - `QuestionType` union type enumerating all 27+ supported question types
  - `QuestionOption` interface for selectable options

- **Theme** (`src/types/Theme.ts`):
  - `ColorTheme` interface with color scale (50-900)
  - `colorThemes` array containing all predefined themes

### Data

- **sampleQuestions.ts** (`src/data/`):
  - Contains sample data for all question types to demonstrate features
  - Used by App.tsx to render the preview grid

## Styling

- **Tailwind CSS** configured with extended color palette in `tailwind.config.js`
- **Dynamic inline styles** used extensively for theme-based coloring
- Custom CSS classes defined in `src/index.css` (e.g., `question-card`, `radio-option`)
- Responsive design with mobile-first approach using Tailwind's `sm:` breakpoints

## Key Patterns

### Theme Application

Question components receive theme colors and apply them dynamically:
- Background colors use theme's 50-100 shades
- Border colors use theme's 200-400 shades
- Active/selected states use theme's 500-600 shades
- Gradients blend 500 and 600 shades

### Component Props Pattern

All question components follow this signature:
```typescript
interface QuestionProps {
  question: Question;
  theme: ColorTheme;
  colorStyle?: 'solid' | 'gradient';
}
```

### State Management

- Local component state using React hooks (`useState`)
- No global state management (Redux, Context, etc.)
- Theme and mode selections managed in App.tsx and passed down

## Adding New Question Types

1. Define the question type in `src/types/Question.ts` QuestionType union
2. Create component(s) in `src/components/questions/` (basic and/or advance)
3. Add import and case in `QuestionRenderer.tsx`
4. Add sample question to `src/data/sampleQuestions.ts`
