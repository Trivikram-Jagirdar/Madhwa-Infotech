import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const Button = ({ children, onClick, variant = 'primary', className = '' }: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105';
  
  const variants = {
    primary: 'bg-gradient-to-r from-purple-900 to-fuchsia-600 text-white hover:from-purple-800 hover:to-fuchsia-500 shadow-lg hover:shadow-fuchsia-500/25',
    secondary: 'border-2 border-purple-900 text-white hover:bg-purple-900/20',
  };

  const buttonStyles = `${baseStyles} ${variants[variant]} ${className}`;

  return (
    <button onClick={onClick} className={buttonStyles}>
      {children}
    </button>
  );
};

export default Button;