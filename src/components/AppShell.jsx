import React from 'react';

const AppShell = ({ children, variant = 'default' }) => {
  const baseClasses = "min-h-screen w-full";
  const variantClasses = {
    default: "bg-bg",
    glass: "bg-bg backdrop-blur-sm"
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]}`}>
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppShell;