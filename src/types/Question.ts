export interface QuestionOption {
  id: string;
  text: string;
  image?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  image?: string;
  required?: boolean;
  options?: QuestionOption[];
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
}

export type QuestionType = 
  | 'single-choice'
  | 'multiple-choice'
  | 'image-choice'
  | 'binary-choice'
  | 'dropdown'
  | 'consent'
  | 'button-list'
  | 'matrix-grid'
  | 'short-answer'
  | 'long-answer'
  | 'star-rating'
  | 'nps'
  | 'ranked-choice'
  | 'slider'
  | 'contact-info'
  | 'phone-number'
  | 'email'
  | 'date'
  | 'number'
  | 'address'
  | 'website'
  | 'welcome-screen'
  | 'statement'
  | 'promo-code'
  | 'thank-you'
  | 'like-unlike'
  | 'redirect-url';