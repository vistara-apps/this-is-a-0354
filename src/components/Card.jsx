import React from 'react';

const Card = ({ 
  children, 
  variant = 'default',
  interactive = false,
  onClick,
  className = '',
  ...props 
}) => {
  const baseClasses = "bg-surface rounded-lg shadow-card transition-all duration-200";
  
  const variants = {
    default: "p-lg",
    interactive: "p-lg hover:shadow-modal hover:scale-[1.02] cursor-pointer"
  };

  const interactiveClasses = interactive || onClick ? "hover:shadow-modal hover:scale-[1.02] cursor-pointer" : "";

  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${interactiveClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;