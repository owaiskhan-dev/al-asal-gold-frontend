
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'outline' | 'secondary';
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  className = '', 
  variant = 'primary',
  type = 'button'
}) => {
  const baseStyles = "px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none shadow-lg hover:shadow-xl text-center inline-block";
  
  const variants = {
    primary: "bg-amber-600 hover:bg-amber-700 text-white border-2 border-transparent",
    outline: "bg-transparent border-2 border-amber-600 text-amber-600 hover:bg-amber-50",
    secondary: "bg-stone-900 hover:bg-stone-800 text-white border-2 border-transparent"
  };

  return (
    <button 
      type={type}
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
