import { Question } from '../types/Question';

export const sampleQuestions: Question[] = [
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
    type: 'button-list',
    title: 'Rate the importance of these skills',
    options: [
      { id: '1', text: 'Problem Solving' },
      { id: '2', text: 'Communication' },
      { id: '3', text: 'Teamwork' },
      { id: '4', text: 'Leadership' }
    ]
  },
  {
    id: '8',
    type: 'matrix-grid',
    title: 'Rate your satisfaction with these aspects',
    options: [
      { id: '1', text: 'Work-life balance' },
      { id: '2', text: 'Compensation' },
      { id: '3', text: 'Growth opportunities' },
      { id: '4', text: 'Team culture' }
    ]
  },
  {
    id: '9',
    type: 'short-answer',
    title: 'What is your job title?',
    placeholder: 'e.g., Software Developer',
    required: true
  },
  {
    id: '10',
    type: 'long-answer',
    title: 'Describe your ideal work environment',
    placeholder: 'Please provide details about your preferences...',
    required: false
  },
  {
    id: '11',
    type: 'star-rating',
    title: 'How would you rate our service?',
    max: 5,
    required: true
  },
  {
    id: '12',
    type: 'nps',
    title: 'How likely are you to recommend us to a friend or colleague?',
    description: '0 = Not at all likely, 10 = Extremely likely',
    min: 0,
    max: 10,
    required: true
  },
  {
    id: '13',
    type: 'ranked-choice',
    title: 'Rank these features by importance (1 = most important)',
    options: [
      { id: '1', text: 'User Interface' },
      { id: '2', text: 'Performance' },
      { id: '3', text: 'Security' },
      { id: '4', text: 'Scalability' }
    ]
  },
  {
    id: '14',
    type: 'slider',
    title: 'What is your preferred work hours per week?',
    min: 20,
    max: 60,
    step: 5,
    required: true
  },
  {
    id: '15',
    type: 'contact-info',
    title: 'Please provide your contact information',
    required: true
  },
  {
    id: '16',
    type: 'phone-number',
    title: 'What is your phone number?',
    placeholder: '+1 (555) 123-4567',
    required: true
  },
  {
    id: '17',
    type: 'email',
    title: 'What is your email address?',
    placeholder: 'user@example.com',
    required: true
  },
  {
    id: '18',
    type: 'date',
    title: 'When did you start your current job?',
    required: true
  },
  {
    id: '19',
    type: 'number',
    title: 'How many years of experience do you have?',
    min: 0,
    max: 50,
    required: true
  },
  {
    id: '20',
    type: 'address',
    title: 'What is your work address?',
    required: false
  },
  {
    id: '21',
    type: 'website',
    title: 'What is your portfolio website?',
    placeholder: 'https://example.com',
    required: false
  },
  {
    id: '22',
    type: 'welcome-screen',
    title: 'Chào mừng đến với khảo sát của chúng tôi!',
    description: 'Khảo sát này sẽ mất khoảng 5-10 phút để hoàn thành. Câu trả lời của bạn sẽ giúp chúng tôi cải thiện dịch vụ tốt hơn.',
    required: false
  },
  {
    id: '23',
    type: 'statement',
    title: 'Thông tin quan trọng về quyền riêng tư',
    description: 'Tất cả thông tin bạn cung cấp sẽ được bảo mật tuyệt đối và chỉ được sử dụng cho mục đích nghiên cứu. Chúng tôi không chia sẻ dữ liệu cá nhân với bên thứ ba.',
    required: false
  },
  {
    id: '24',
    type: 'promo-code',
    title: 'Bạn có mã giảm giá không?',
    description: 'Nhập mã giảm giá để nhận ưu đại đặc biệt (không bắt buộc)',
    required: false
  },
  {
    id: '25',
    type: 'thank-you',
    title: 'Cảm ơn bạn đã tham gia!',
    description: 'Phản hồi của bạn rất có giá trị đối với chúng tôi. Chúng tôi sẽ xem xét kỹ lưỡng tất cả các ý kiến và sử dụng chúng để cải thiện dịch vụ.',
    required: false
  },
  {
    id: '26',
    type: 'like-unlike',
    title: 'How do you feel about these reading habits?',
    description: 'Please indicate whether you like or dislike each statement',
    required: false,
    options: [
      { id: '1', text: 'I want to be a better reader' },
      { id: '2', text: 'I like to read books about funny people' },
      { id: '3', text: 'I have a lot of books at my house' },
      { id: '4', text: 'I like to play instead of read' }
    ]
  },
  {
    id: '27',
    type: 'redirect-url',
    title: 'Hoàn thành khảo sát',
    description: 'Bạn sẽ được chuyển hướng đến trang web của chúng tôi để nhận thêm thông tin.',
    placeholder: 'https://example.com/thank-you',
    required: false
  }
];