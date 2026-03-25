import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-secondary',
    secondary: 'bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white',
    accent: 'bg-accent text-white hover:bg-accent-1',
    outline: 'bg-transparent border-2 border-current hover:bg-white/10',
  };

  const baseStyles = 'px-6 py-3 rounded-medium font-semibold transition-all duration-300 text-center inline-block cursor-pointer';

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
