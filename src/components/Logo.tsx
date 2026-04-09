import React from "react";

const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-baseline select-none ${className}`}>
      {/* Custom 'Q' SVG */}
      <svg
        viewBox="0 0 90 80"
        className="h-6 sm:h-[26px] w-auto text-foreground shrink-0 translate-y-[3px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* The flat-bottom tail of the Q */}
        <path d="M 40 74 L 90 74 L 65 42 Z" fill="currentColor" />
        
        {/* The thick outer ring */}
        <circle cx="40" cy="40" r="26" stroke="currentColor" strokeWidth="14" />
        
        {/* The inner blue dot (Matched to your button blue) */}
        <circle cx="40" cy="40" r="15" fill="#2563EB" />
      </svg>

      {/* The remaining text */}
      <span className="text-2xl sm:text-[28px] font-extrabold tracking-[-0.04em] uppercase text-foreground font-sans leading-none -ml-1">
        YROXIS
      </span>
    </div>
  );
};

export default Logo;