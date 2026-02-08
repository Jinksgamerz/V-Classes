import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'light' | 'dark'; // 'light' for dark backgrounds, 'dark' for light backgrounds
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", showText = true, variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-primary-900';
  const subTextColor = variant === 'light' ? 'text-blue-200' : 'text-accent-600';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img src="/logo.png" alt="V-CLASSES logo" className="h-full w-auto object-contain" />

      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-extrabold tracking-tight text-xl ${textColor}`}>
            V-CLASSES
          </span>
          <span className={`text-[0.6rem] font-bold uppercase tracking-widest ${subTextColor}`}>
            Math & Science
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;