import React from 'react';
import { Section } from '../types';
import { QuestionInput } from './QuestionInputs';

interface SectionViewProps {
  section: Section;
  responses: Record<string, any>;
  onUpdateResponse: (id: string, value: any) => void;
  errors: Record<string, string>;
}

export const SectionView: React.FC<SectionViewProps> = ({
  section,
  responses,
  onUpdateResponse,
  errors
}) => {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {section.title}
        </h2>
        {section.description && (
          <p className="text-slate-600 text-lg">{section.description}</p>
        )}
      </div>

      {/* Display images if they exist */}
      {section.images && section.images.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-800">Design Figures</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.images.map((imageSrc, index) => (
              <div 
                key={index} 
                className="rounded-xl overflow-hidden border-2 border-slate-200 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
                onClick={() => window.open(imageSrc, '_blank')}
              >
                <img 
                  src={imageSrc} 
                  alt={`Figure ${index + 1}`}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f1f5f9" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="18" fill="%2394a3b8"%3EImage not found%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div className="p-3 bg-slate-50 text-center">
                  <p className="text-sm font-medium text-slate-600">
                    Figure {index + 1} - Click to enlarge
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500 italic">
            💡 Tip: Click on any image to view it in full size
          </p>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-8 pt-4">
        {section.questions.map((question) => (
          <QuestionInput
            key={question.id}
            question={question}
            value={responses[question.id]}
            onChange={(value) => onUpdateResponse(question.id, value)}
            error={errors[question.id]}
          />
        ))}
      </div>
    </div>
  );
};