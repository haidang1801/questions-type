import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface ContactInfoProps {
  question: Question;
  theme: ColorTheme;
}

export const ContactInfo: React.FC<ContactInfoProps> = ({ question, theme }) => {
  const [contactData, setContactData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: ''
  });

  const handleChange = (field: string, value: string) => {
    setContactData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div 
      className="question-card"
      style={{
        background: `linear-gradient(135deg, ${theme.colors[50]} 0%, ${theme.colors[100]} 100%)`,
        borderColor: theme.colors[200]
      }}
    >
      <h3 className="question-title">{question.title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div>
          <label className="form-label">First Name</label>
          <input
            type="text"
            value={contactData.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            className="form-input"
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            placeholder="John"
          />
        </div>
        <div>
          <label className="form-label">Last Name</label>
          <input
            type="text"
            value={contactData.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className="form-input"
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            placeholder="Doe"
          />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input
            type="email"
            value={contactData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="form-input"
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="form-label">Phone</label>
          <input
            type="tel"
            value={contactData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="form-input"
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            placeholder="+1 (555) 123-4567"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="form-label">Company (Optional)</label>
          <input
            type="text"
            value={contactData.company}
            onChange={(e) => handleChange('company', e.target.value)}
            className="form-input"
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            placeholder="Company Name"
          />
        </div>
      </div>
    </div>
  );
};