import React from 'react';

export function Logo({ 
  className = "", 
  iconClassName = "h-7 w-7", 
  textClassName = "text-xl", 
  theme = "dark", 
  showText = true 
}) {
  // Brand Colors
  const mainColor = theme === 'light' ? '#F5F2EC' : '#20211F'; // Charcoal / Cream
  const accentColor = '#B65F45'; // Terracotta

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg 
        viewBox="0 0 32 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${iconClassName}`}
      >
        {/* Architectural R Monogram */}
        
        {/* Main Body (Stem + Loop) with negative space hole */}
        <path 
          fillRule="evenodd" 
          clipRule="evenodd" 
          d="M5 4H21C25.418 4 29 7.582 29 12C29 16.418 25.418 20 21 20H11V28H5V4ZM11 10V14H21C22.105 14 23 13.105 23 12C23 10.895 22.105 10 21 10H11Z" 
          fill={mainColor} 
        />
        
        {/* Structural Leg Accent */}
        <path 
          d="M17 20L25 28H31L23 20H17Z" 
          fill={accentColor} 
        />
      </svg>
      
      {showText && (
        <span 
          className={`font-extrabold tracking-tight ${textClassName}`}
          style={{ color: mainColor }}
        >
          RentFlow
        </span>
      )}
    </div>
  );
}
