import React from 'react';
import { Question } from '../types/Question';
import { ColorTheme } from '../types/Theme';
import { SingleChoice } from './questions/SingleChoice';
import { MultipleChoice } from './questions/MultipleChoice';
import { ImageChoice } from './questions/ImageChoice';
import { BinaryChoice } from './questions/BinaryChoice';
import { Dropdown } from './questions/Dropdown';
import { Consent } from './questions/Consent';
import { ButtonList } from './questions/ButtonList';
import { MatrixGrid } from './questions/MatrixGrid';
import { ShortAnswer } from './questions/ShortAnswer';
import { LongAnswer } from './questions/LongAnswer';
import { StarRating } from './questions/StarRating';
import { NPS } from './questions/NPS';
import { RankedChoice } from './questions/RankedChoice';
import { Slider } from './questions/Slider';
import { ContactInfo } from './questions/ContactInfo';
import { PhoneNumber } from './questions/PhoneNumber';
import { Email } from './questions/Email';
import { Date } from './questions/Date';
import { Number } from './questions/Number';
import { Address } from './questions/Address';
import { Website } from './questions/Website';
import { WelcomeScreen } from './questions/WelcomeScreen';
import { Statement } from './questions/Statement';
import { PromoCode } from './questions/PromoCode';
import { ThankYou } from './questions/ThankYou';
import { RedirectUrl } from './questions/RedirectUrl';
import { LikeUnlike } from './questions/LikeUnlike';
import { StarRatingAdvance } from './questions/StarRatingAdvance';
import { SingleChoiceAdvance } from './questions/SingleChoiceAdvance';
import { MultipleChoiceAdvance } from './questions/MultipleChoiceAdvance';
import { ImageChoiceAdvance } from './questions/ImageChoiceAdvance';
import { BinaryChoiceAdvance } from './questions/BinaryChoiceAdvance';
import { DropdownAdvance } from './questions/DropdownAdvance';
import { ConsentAdvance } from './questions/ConsentAdvance';
import { ButtonListAdvance } from './questions/ButtonListAdvance';

interface QuestionRendererProps {
  question: Question;
  theme: ColorTheme;
  isAdvance?: boolean;
  colorStyle?: 'solid' | 'gradient';
}

export const QuestionRenderer: React.FC<QuestionRendererProps> = ({ 
  question, 
  theme, 
  isAdvance = false, 
  colorStyle = 'gradient' 
}) => {
  const renderQuestion = () => {
    switch (question.type) {
      case 'single-choice':
        return isAdvance ? 
          <SingleChoiceAdvance question={question} theme={theme} colorStyle={colorStyle} /> : 
          <SingleChoice question={question} theme={theme} colorStyle={colorStyle} />;
      case 'multiple-choice':
        return isAdvance ? 
          <MultipleChoiceAdvance question={question} theme={theme} colorStyle={colorStyle} /> : 
          <MultipleChoice question={question} theme={theme} colorStyle={colorStyle} />;
      case 'image-choice':
        return isAdvance ? 
          <ImageChoiceAdvance question={question} theme={theme} /> : 
          <ImageChoice question={question} theme={theme} colorStyle={colorStyle} />;
      case 'binary-choice':
        return isAdvance ? 
          <BinaryChoiceAdvance question={question} theme={theme} /> : 
          <BinaryChoice question={question} theme={theme} colorStyle={colorStyle} />;
      case 'dropdown':
        return isAdvance ? 
          <DropdownAdvance question={question} theme={theme} colorStyle={colorStyle} /> : 
          <Dropdown question={question} theme={theme} colorStyle={colorStyle} />;
      case 'consent':
        return isAdvance ? 
          <ConsentAdvance question={question} theme={theme} /> : 
          <Consent question={question} theme={theme} colorStyle={colorStyle} />;
      case 'button-list':
        return isAdvance ? 
          <ButtonListAdvance question={question} theme={theme} /> : 
          <ButtonList question={question} theme={theme} colorStyle={colorStyle} />;
      case 'matrix-grid':
        return <MatrixGrid question={question} theme={theme} colorStyle={colorStyle} />;
      case 'short-answer':
        return <ShortAnswer question={question} theme={theme} colorStyle={colorStyle} />;
      case 'long-answer':
        return <LongAnswer question={question} theme={theme} colorStyle={colorStyle} />;
      case 'star-rating':
        return isAdvance ? 
          <StarRatingAdvance question={question} theme={theme}  /> : 
          <StarRating question={question} theme={theme} colorStyle={colorStyle} />;
      case 'nps':
        return <NPS question={question} theme={theme} colorStyle={colorStyle} />;
      case 'ranked-choice':
        return <RankedChoice question={question} theme={theme} colorStyle={colorStyle} />;
      case 'slider':
        return <Slider question={question} theme={theme} colorStyle={colorStyle} />;
      case 'contact-info':
        return <ContactInfo question={question} theme={theme}  />;
      case 'phone-number':
        return <PhoneNumber question={question} theme={theme}  />;
      case 'email':
        return <Email question={question} theme={theme} />;
      case 'date':
        return <Date question={question} theme={theme}  />;
      case 'number':
        return <Number question={question} theme={theme} />;
      case 'address':
        return <Address question={question} theme={theme}  />;
      case 'website':
        return <Website question={question} theme={theme} />;
      case 'welcome-screen':
        return <WelcomeScreen question={question} theme={theme}  />;
      case 'statement':
        return <Statement question={question} theme={theme}  />;
      case 'promo-code':
        return <PromoCode question={question} theme={theme}  />;
      case 'thank-you':
        return <ThankYou question={question} theme={theme}  />;
      case 'like-unlike':
        return <LikeUnlike question={question} theme={theme}  />;
      case 'redirect-url':
        return <RedirectUrl question={question} theme={theme}  />;
      default:
        return <div className="question-card">Unsupported question type: {question.type}</div>;
    }
  };

  return (
    <div className="relative">
      {renderQuestion()}
      {question.required && (
        <span className="absolute top-6 right-6 text-red-500 text-sm font-medium">
          Required *
        </span>
      )}
    </div>
  );
};