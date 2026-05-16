import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {/* User's Original CC Icon */}
      <div className="relative flex-shrink-0">
        <img 
          src="/cc-icon.png" 
          alt="CC" 
          className="h-16 w-auto object-contain mix-blend-screen"
        />
        <div className="absolute -bottom-3 left-0 w-full text-center">
          <span className="text-[7px] font-classyco tracking-[0.2em] uppercase text-white/60 whitespace-nowrap">
            Timeless Style
          </span>
        </div>
      </div>
      
      {/* Brand Wordmark - QB One Medium Condensed Style */}
      <div className="flex flex-col">
        <span className="text-[14px] font-bold tracking-[0.1em] leading-none mb-1 opacity-40 font-angular">क्लासिको</span>
        <h1 className="text-4xl lg:text-5xl font-classyco uppercase tracking-tight leading-none text-white">
          CLASSYCO
        </h1>
        <div className="flex items-center justify-end mt-0.5">
          <span className="text-[12px] font-classyco tracking-[0.1em] opacity-60 text-white italic">MEN'S WEAR</span>
        </div>
      </div>
    </div>
  );
}
