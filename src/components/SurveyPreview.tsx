import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { Question } from '../types/Question';
import { ColorTheme } from '../types/Theme';
import { QuestionRenderer } from './QuestionRenderer';

interface SurveyPreviewProps {
  theme: ColorTheme;
  isAdvance: boolean;
  colorStyle?: 'solid' | 'gradient';
  onClose: () => void;
}

const previewQuestions: Question[] = [
  {
    id: 'preview-1',
    type: 'welcome-screen',
    title: 'Chào mừng đến với khảo sát của chúng tôi!',
    description: 'Khảo sát này sẽ mất khoảng 3-5 phút để hoàn thành. Câu trả lời của bạn sẽ giúp chúng tôi cải thiện dịch vụ tốt hơn.',
    required: false,
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'preview-2',
    type: 'single-choice',
    title: 'Bạn làm việc ở lĩnh vực nào?',
    description: 'Chọn lĩnh vực phù hợp nhất với công việc hiện tại của bạn',
    required: true,
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
    options: [
      { id: '1', text: 'Công nghệ thông tin' },
      { id: '2', text: 'Marketing & Truyền thông' },
      { id: '3', text: 'Tài chính & Ngân hàng' },
      { id: '4', text: 'Giáo dục' },
      { id: '5', text: 'Khác' }
    ]
  },
  {
    id: 'preview-3',
    type: 'star-rating',
    title: 'Bạn đánh giá dịch vụ của chúng tôi như thế nào?',
    image: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400',
    max: 5,
    required: true
  },
  {
    id: 'preview-4',
    type: 'multiple-choice',
    title: 'Bạn quan tâm đến những tính năng nào?',
    description: 'Chọn tất cả các tính năng bạn muốn chúng tôi cải thiện',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400',
    required: false,
    options: [
      { id: '1', text: 'Giao diện người dùng' },
      { id: '2', text: 'Tốc độ xử lý' },
      { id: '3', text: 'Bảo mật' },
      { id: '4', text: 'Hỗ trợ khách hàng' },
      { id: '5', text: 'Tính năng mobile' }
    ]
  },
  {
    id: 'preview-5',
    type: 'thank-you',
    title: 'Cảm ơn bạn đã tham gia!',
    description: 'Phản hồi của bạn rất có giá trị đối với chúng tôi. Chúng tôi sẽ xem xét kỹ lưỡng tất cả các ý kiến và sử dụng chúng để cải thiện dịch vụ.',
    required: false,
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const SurveyPreview: React.FC<SurveyPreviewProps> = ({ theme, isAdvance, colorStyle = 'gradient', onClose }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentQuestion = previewQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === previewQuestions.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div 
          className="px-6 py-4 relative overflow-hidden"
          style={{
            background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/10 to-transparent"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Logo */}
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))',
                  border: '2px solid rgba(255,255,255,0.2)'
                }}
              >
                <svg 
                  className="w-6 h-6 text-white" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <div>
              <h2 className="text-xl font-bold text-white">Survey Preview</h2>
              <p className="text-white/90 text-sm">
                Câu hỏi {currentQuestionIndex + 1} / {previewQuestions.length}
              </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-gray-200">
          <div 
            className="h-full transition-all duration-500 ease-out"
            style={{
              background: colorStyle === 'solid' 
                ? theme.colors[500]
                : `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`
            }}
          />
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {/* Company Logo */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=120&h=120"
                alt="Company Logo"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shadow-xl border-4 border-white"
              />
              <div 
                className="absolute inset-0 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors[500]}20, ${theme.colors[600]}20)`,
                  border: `2px solid ${theme.colors[200]}`
                }}
              />
            </div>
          </div>
          
          {/* Question Image */}
          {currentQuestion.image && (
            <div className="flex justify-center mb-6">
              <div className="relative">
                <img 
                  src={currentQuestion.image}
                  alt="Question illustration"
                  className="w-full max-w-md h-32 sm:h-40 object-cover rounded-2xl shadow-lg"
                />
                <div 
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${theme.colors[500]}10, ${theme.colors[600]}10)`,
                    border: `1px solid ${theme.colors[200]}40`
                  }}
                />
              </div>
            </div>
          )}
          
          <QuestionRenderer 
            question={currentQuestion} 
            theme={theme} 
            isAdvance={isAdvance}
            colorStyle={colorStyle}
          />
        </div>

        {/* Navigation */}
        <div className="px-6 py-4 bg-gray-50 flex items-center justify-between border-t">
          <button
            onClick={handlePrevious}
            disabled={isFirstQuestion}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: isFirstQuestion ? '#f3f4f6' : 'white',
              color: isFirstQuestion ? '#9ca3af' : theme.colors[600],
              border: `2px solid ${isFirstQuestion ? '#e5e7eb' : theme.colors[200]}`
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại</span>
          </button>

          <div className="flex space-x-2">
            {previewQuestions.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor: index <= currentQuestionIndex ? theme.colors[500] : '#e5e7eb'
                }}
              />
            ))}
          </div>

          {isLastQuestion ? (
            <button
              onClick={handleFinish}
              className="flex items-center space-x-2 px-6 py-2 rounded-xl font-bold text-white transition-all hover:scale-105 shadow-lg"
              style={{
                background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`
              }}
            >
              <CheckCircle className="w-4 h-4" />
              <span>Hoàn thành</span>
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center space-x-2 px-6 py-2 rounded-xl font-bold text-white transition-all hover:scale-105 shadow-lg"
              style={{
                background: `linear-gradient(to right, ${theme.colors[500]}, ${theme.colors[600]})`
              }}
            >
              <span>Tiếp theo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};