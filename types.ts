
export type QuestionType = 'choice' | 'checkbox' | 'text' | 'textarea' | 'scale' | 'ranking';

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  options?: string[];
  required?: boolean;
  min?: number;
  max?: number;
}

export interface Section {
  id: number;
  title: string;
  description?: string;
  images?: string[];
  questions: Question[];
}

export interface SurveyResponse {
  id: string;
  timestamp: string;
  data: Record<string, any>;
  completed: boolean;
}

export interface SurveyState {
  responses: Record<string, any>;
  currentSection: number;
}
