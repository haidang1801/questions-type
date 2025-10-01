import React, { useState } from 'react';
import { Question } from '../../types/Question';
import { ColorTheme } from '../../types/Theme';

interface AddressProps {
  question: Question;
  theme: ColorTheme;
}

export const Address: React.FC<AddressProps> = ({ question, theme }) => {
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  const handleChange = (field: string, value: string) => {
    setAddress(prev => ({ ...prev, [field]: value }));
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
      <div className="space-y-4">
        <div>
          <label className="form-label">Street Address</label>
          <input
            type="text"
            value={address.street}
            onChange={(e) => handleChange('street', e.target.value)}
            className="form-input"
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            style={{
              borderColor: theme.colors[200],
              '--tw-ring-color': theme.colors[500]
            } as React.CSSProperties}
            placeholder="123 Main Street"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="form-label">City</label>
            <input
              type="text"
              value={address.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="form-input"
              placeholder="New York"
            />
          </div>
          <div>
            <label className="form-label">State/Province</label>
            <input
              type="text"
              value={address.state}
              onChange={(e) => handleChange('state', e.target.value)}
              className="form-input"
              placeholder="NY"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="form-label">ZIP/Postal Code</label>
            <input
              type="text"
              value={address.zipCode}
              onChange={(e) => handleChange('zipCode', e.target.value)}
              className="form-input"
              placeholder="10001"
            />
          </div>
          <div>
            <label className="form-label">Country</label>
            <input
              type="text"
              value={address.country}
              onChange={(e) => handleChange('country', e.target.value)}
              className="form-input"
              placeholder="United States"
            />
          </div>
        </div>
      </div>
    </div>
  );
};