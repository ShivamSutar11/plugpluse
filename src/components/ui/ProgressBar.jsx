import React from 'react';

export const ProgressBar = ({ progress = 0, variant = 'primary', className = '' }) => {
  const getColor = () => {
    switch (variant) {
      case 'success': return 'var(--color-working)';
      case 'warning': return 'var(--color-busy)';
      case 'danger': return 'var(--color-offline)';
      default: return 'var(--color-primary)';
    }
  };

  return (
    <div className={`w-full bg-surface-hover rounded-full h-2 overflow-hidden ${className}`}>
      <div 
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.min(Math.max(progress, 0), 100)}%`, backgroundColor: getColor() }}
      />
    </div>
  );
};
