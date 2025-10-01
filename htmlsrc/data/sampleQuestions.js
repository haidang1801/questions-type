// Sample questions for preview
const sampleQuestions = [
  {
    id: '1',
    type: 'single-choice',
    title: 'What is your preferred programming language?',
    description: 'Choose one option that best describes your preference',
    required: true,
    options: [
      { id: '1', text: 'JavaScript' },
      { id: '2', text: 'Python' },
      { id: '3', text: 'Java' },
      { id: '4', text: 'C++' },
      { id: '5', text: 'Other' }
    ]
  },
  {
    id: '2',
    type: 'multiple-choice',
    title: 'Which technologies do you use regularly?',
    description: 'Select all that apply',
    required: false,
    options: [
      { id: '1', text: 'React' },
      { id: '2', text: 'Vue.js' },
      { id: '3', text: 'Angular' },
      { id: '4', text: 'Node.js' },
      { id: '5', text: 'Express.js' },
      { id: '6', text: 'MongoDB' }
    ]
  },
  {
    id: '3',
    type: 'image-choice',
    title: 'Which design style do you prefer?',
    description: 'Click on your preferred design approach',
    required: true,
    options: [
      { id: '1', text: 'Minimalist', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { id: '2', text: 'Modern', image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { id: '3', text: 'Classic', image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300' }
    ]
  },
  {
    id: '4',
    type: 'binary-choice',
    title: 'Do you enjoy working remotely?',
    required: true,
    options: [
      { id: '1', text: 'Yes' },
      { id: '2', text: 'No' }
    ]
  },
  {
    id: '5',
    type: 'dropdown',
    title: 'What is your experience level?',
    required: true,
    options: [
      { id: '1', text: 'Beginner (0-1 years)' },
      { id: '2', text: 'Intermediate (2-5 years)' },
      { id: '3', text: 'Advanced (6-10 years)' },
      { id: '4', text: 'Expert (10+ years)' }
    ]
  },
  {
    id: '6',
    type: 'consent',
    title: 'I agree to the terms and conditions',
    required: true
  },
  {
    id: '7',
    type: 'short-answer',
    title: 'What is your job title?',
    placeholder: 'e.g., Software Developer',
    required: true
  },
  {
    id: '8',
    type: 'long-answer',
    title: 'Describe your ideal work environment',
    placeholder: 'Please provide details about your preferences...',
    required: false
  },
  {
    id: '9',
    type: 'star-rating',
    title: 'How would you rate our service?',
    max: 5,
    required: true
  },
  {
    id: '10',
    type: 'nps',
    title: 'How likely are you to recommend us to a friend or colleague?',
    description: '0 = Not at all likely, 10 = Extremely likely',
    min: 0,
    max: 10,
    required: true
  },
  {
    id: '11',
    type: 'slider',
    title: 'What is your preferred work hours per week?',
    min: 20,
    max: 60,
    step: 5,
    required: true
  },
  {
    id: '12',
    type: 'email',
    title: 'What is your email address?',
    placeholder: 'user@example.com',
    required: true
  },
  {
    id: '13',
    type: 'phone-number',
    title: 'What is your phone number?',
    placeholder: '+1 (555) 123-4567',
    required: true
  },
  {
    id: '14',
    type: 'date',
    title: 'When did you start your current job?',
    required: true
  },
  {
    id: '15',
    type: 'number',
    title: 'How many years of experience do you have?',
    min: 0,
    max: 50,
    required: true
  },
  {
    id: '16',
    type: 'welcome-screen',
    title: 'Welcome to our survey!',
    description: 'This survey will take approximately 5-10 minutes to complete. Your responses will help us improve our services.',
    required: false
  },
  {
    id: '17',
    type: 'statement',
    title: 'Important Privacy Information',
    description: 'All information you provide will be kept strictly confidential and used only for research purposes. We do not share personal data with third parties.',
    required: false
  },
  {
    id: '18',
    type: 'thank-you',
    title: 'Thank you for participating!',
    description: 'Your feedback is very valuable to us. We will carefully review all responses and use them to improve our services.',
    required: false
  }
];
