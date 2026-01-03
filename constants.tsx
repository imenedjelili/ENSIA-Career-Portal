
import React from 'react';
import { Section } from './types';

export const ENSIA_BLUE = '#2C5F9E';
export const LIGHT_BLUE = '#4A90E2';
export const ACCENT_TEAL = '#00D4AA';

export const SURVEY_SECTIONS: Section[] = [
  {
    id: 1,
    title: 'Demographic Information',
    questions: [
      { id: 'q1', label: 'Current year of study', type: 'choice', required: true, options: ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'] },
      { id: 'q2', label: 'Age range', type: 'choice', required: true, options: ['18-20', '21-23', '24-26', '27+'] },
      { id: 'q4', label: 'Previous internship experience', type: 'choice', required: true, options: ['Yes multiple', 'Yes one', 'No but looking', 'No not yet'] },
    ]
  },
  {
    id: 2,
    title: 'Current Experience & Pain Points',
    questions: [
      { id: 'q5', label: 'How do you currently search for opportunities?', type: 'checkbox', required: true, options: ['Social media', 'Email', 'Word of mouth', 'Company websites', 'WhatsApp', 'Other'] },
      { id: 'q6', label: 'Biggest challenges when searching?', type: 'checkbox', required: true, options: ['Scattered info', 'Missing opportunities', 'Hard to match skills', 'Lack of details', 'Hard to track', 'Too much irrelevant info', 'Trustworthiness concerns', 'Other'] },
      { id: 'q7', label: 'Time spent searching per week', type: 'choice', required: true, options: ['< 1hr', '1-3hrs', '3-5hrs', '> 5hrs', 'Don\'t actively search'] },
      { id: 'q8', label: 'Ever missed an opportunity due to late discovery?', type: 'choice', required: true, options: ['Yes multiple times', 'Yes once', 'No', 'Not sure'] },
      { id: 'q9', label: 'Difficulty finding relevant opportunities (1-5 Scale)', type: 'scale', required: true, min: 1, max: 5 },
    ]
  },
  {
    id: 3,
    title: 'Needs & Expectations',
    questions: [
      { id: 'q10', label: 'Expected features from career portal', type: 'checkbox', required: true, options: ['Search bar', 'Filters (location/skills/etc)', 'Company profiles', 'Save/bookmark', 'Email notifications', 'Direct application', 'Deadline reminders', 'Other'] },
      { id: 'q11', label: 'Most useful filters (Rank your top 3)', type: 'ranking', required: true, options: ['Location', 'Posting date', 'Company', 'Duration', 'Skills', 'Deadline', 'Type'] },
      { id: 'q12', label: 'Importance of mobile app', type: 'choice', required: true, options: ['Very important', 'Important', 'Neutral', 'Not important - website enough'] },
      { id: 'q13', label: 'Would use notification features?', type: 'choice', required: true, options: ['Yes', 'Maybe', 'No'] },
      { id: 'q14', label: 'Valuable company information', type: 'checkbox', required: true, options: ['Description/mission', 'Size', 'Location', 'Tech stack', 'Previous ENSIA interns', 'Requirements', 'Culture', 'Salary', 'Other'] },
    ]
  },
  {
    id: 4,
    title: 'Technology Usage',
    questions: [
      { id: 'q15', label: 'Primary device for browsing', type: 'choice', required: true, options: ['Smartphone', 'Laptop/Desktop', 'Tablet', 'Equally both'] },
      { id: 'q16', label: 'Comfort with digital platforms', type: 'choice', required: true, options: ['Very comfortable', 'Comfortable', 'Neutral', 'Uncomfortable', 'Very uncomfortable'] },
      { id: 'q17', label: 'Accessibility needs', type: 'choice', required: true, options: ['No', 'Yes - Hearing', 'Yes - Visual', 'Yes - Motor', 'Other'] },
      { id: 'q18', label: 'Preferred language', type: 'choice', required: true, options: ['English', 'French', 'Arabic', 'Bilingual EN/FR', 'Multilingual'] },
    ]
  },
  {
    id: 5,
    title: 'Design Feedback',
    description: 'Please review the prototype screenshots below before answering.',
    images: [
      './public/home.png',
      './public/offers.png',
      './public/search.png',
      './public/studentprofile.png'
    ],
    questions: [
      { id: 'q20', label: 'Navigation clarity', type: 'choice', required: true, options: ['Very clear', 'Clear', 'Neutral', 'Confusing', 'Very confusing'] },
      { id: 'q21', label: 'Easy to identify where to find offers?', type: 'choice', required: true, options: ['Very easy', 'Easy', 'Not sure', 'Difficult', 'Very difficult'] },
      { id: 'q22', label: 'What do you like about the design?', type: 'textarea', required: false },
      { id: 'q23', label: 'What would you improve?', type: 'textarea', required: false },
      { id: 'q24', label: 'Likelihood to use platform', type: 'scale', required: true, min: 1, max: 5 },
    ]
  },
  {
    id: 6,
    title: 'Additional Feedback',
    questions: [
      { id: 'q25', label: 'Additional features/functionality desired?', type: 'textarea', required: false },
      { id: 'q26', label: 'Any other comments/suggestions?', type: 'textarea', required: false },
      { id: 'q27', label: 'Would you like launch notification?', type: 'choice', required: true, options: ['Yes', 'No'] },
      { id: 'q28', label: 'Email for notification (if yes)', type: 'text', required: false },
    ]
  }
];
