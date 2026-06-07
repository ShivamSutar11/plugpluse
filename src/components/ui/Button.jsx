import React from 'react';
import './ui.css';

export const Button = ({ children, variant = 'primary', size = 'md', fullWidth = false, className = '', onClick, ...props }) => {
  const baseClass = 'btn flex-center gap-2';
  const variantClass = `btn-${variant}`;
  const sizeClass = `btn-${size}`;
  const widthClass = fullWidth ? 'w-full' : '';
  
  return (
    <button 
      className={`${baseClass} ${variantClass} ${sizeClass} ${widthClass} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};
