import React from 'react';
import { ENSIA_BLUE } from '../constants';

export const Logo: React.FC<{ className?: string }> = ({ className = 'h-8' }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="w-10 h-10 bg-ensia-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">
      E
    </div>
    <span className="font-extrabold text-xl text-slate-900">ENSIA Career Portal</span>
  </div>
);

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'outline';
  disabled?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = ''
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-ensia-blue text-white hover:bg-blue-700 shadow-lg hover:shadow-xl',
    ghost: 'text-slate-600 hover:bg-slate-100',
    outline: 'border-2 border-ensia-blue text-ensia-blue hover:bg-blue-50'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

interface ProgressProps {
  value: number;
}

export const Progress: React.FC<ProgressProps> = ({ value }) => (
  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
    <div
      className="h-full bg-gradient-to-r from-ensia-blue to-blue-400 transition-all duration-500 ease-out"
      style={{ width: `${value}%` }}
    />
  </div>
);

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl shadow-sm ${className}`}>
    {children}
  </div>
);

interface BadgeProps {
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ children }) => (
  <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-ensia-blue">
    {children}
  </span>
);