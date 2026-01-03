import React from 'react';
import { Question } from '../types';
import { AlertCircle } from 'lucide-react';

interface QuestionInputProps {
  question: Question;
  value: any;
  onChange: (value: any) => void;
  error?: string;
}

export const QuestionInput: React.FC<QuestionInputProps> = ({
  question,
  value,
  onChange,
  error
}) => {
  const renderInput = () => {
    switch (question.type) {
      case 'choice':
        return (
          <div className="space-y-3">
            {question.options?.map((option) => (
              <label
                key={option}
                className="flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-ensia-blue hover:bg-blue-50"
                style={{
                  borderColor: value === option ? '#2C5F9E' : '#e2e8f0',
                  backgroundColor: value === option ? '#eff6ff' : 'white'
                }}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={value === option}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-5 h-5 text-ensia-blue focus:ring-ensia-blue"
                />
                <span className="ml-3 text-slate-700 font-medium">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <div className="space-y-3">
            {question.options?.map((option) => {
              const isChecked = Array.isArray(value) && value.includes(option);
              return (
                <label
                  key={option}
                  className="flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-ensia-blue hover:bg-blue-50"
                  style={{
                    borderColor: isChecked ? '#2C5F9E' : '#e2e8f0',
                    backgroundColor: isChecked ? '#eff6ff' : 'white'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => {
                      const currentValues = Array.isArray(value) ? value : [];
                      if (e.target.checked) {
                        onChange([...currentValues, option]);
                      } else {
                        onChange(currentValues.filter((v: string) => v !== option));
                      }
                    }}
                    className="w-5 h-5 text-ensia-blue focus:ring-ensia-blue rounded"
                  />
                  <span className="ml-3 text-slate-700 font-medium">{option}</span>
                </label>
              );
            })}
          </div>
        );

      case 'text':
        return (
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-4 border-2 border-slate-200 rounded-xl focus:border-ensia-blue focus:ring-2 focus:ring-ensia-blue/20 outline-none transition-all"
            placeholder="Type your answer..."
          />
        );

      case 'textarea':
        return (
          <textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            rows={5}
            className="w-full p-4 border-2 border-slate-200 rounded-xl focus:border-ensia-blue focus:ring-2 focus:ring-ensia-blue/20 outline-none transition-all resize-none"
            placeholder="Share your thoughts..."
          />
        );

      case 'scale':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center gap-3">
              {Array.from({ length: (question.max || 5) - (question.min || 1) + 1 }, (_, i) => {
                const scaleValue = (question.min || 1) + i;
                return (
                  <button
                    key={scaleValue}
                    type="button"
                    onClick={() => onChange(scaleValue)}
                    className="flex-1 py-4 px-2 border-2 rounded-xl font-bold text-lg transition-all hover:scale-105"
                    style={{
                      borderColor: value === scaleValue ? '#2C5F9E' : '#e2e8f0',
                      backgroundColor: value === scaleValue ? '#2C5F9E' : 'white',
                      color: value === scaleValue ? 'white' : '#64748b'
                    }}
                  >
                    {scaleValue}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between text-sm text-slate-500 px-2">
              <span>Not at all</span>
              <span>Very much</span>
            </div>
          </div>
        );

      case 'ranking':
        const rankings = Array.isArray(value) ? value : [];
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600 mb-4">
              Click to rank (1 = most important). Select your top 3.
            </p>
            {question.options?.map((option) => {
              const rank = rankings.indexOf(option) + 1;
              const isRanked = rank > 0;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    if (isRanked) {
                      onChange(rankings.filter((v: string) => v !== option));
                    } else if (rankings.length < 3) {
                      onChange([...rankings, option]);
                    }
                  }}
                  className="w-full flex items-center justify-between p-4 border-2 rounded-xl transition-all hover:border-ensia-blue"
                  style={{
                    borderColor: isRanked ? '#2C5F9E' : '#e2e8f0',
                    backgroundColor: isRanked ? '#eff6ff' : 'white'
                  }}
                >
                  <span className="text-slate-700 font-medium">{option}</span>
                  {isRanked && (
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: '#2C5F9E' }}
                    >
                      {rank}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-3">
      <label className="block">
        <span className="text-lg font-semibold text-slate-800">
          {question.label}
          {question.required && <span className="text-red-500 ml-1">*</span>}
        </span>
      </label>
      {renderInput()}
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm mt-2">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};