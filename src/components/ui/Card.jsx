import React from 'react';

export const Card = ({ children, className = '', glass = true, onClick }) => {
  const baseClass = glass ? 'glass-panel' : 'bg-surface border border-border rounded-lg';
  const clickableClass = onClick ? 'cursor-pointer hover:border-primary transition-fast' : '';
  
  return (
    <div 
      className={`p-4 ${baseClass} ${clickableClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
