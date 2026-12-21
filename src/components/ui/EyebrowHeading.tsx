import React from 'react';

interface EyebrowHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  light?: boolean;
  className?: string;
}

export function EyebrowHeading({ eyebrow, title, light = false, className = '' }: EyebrowHeadingProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <span className={`w-5 h-0.5 ${light ? 'bg-white' : 'bg-light-primary dark:bg-dark-primary'}`} />
        <span
          className={`font-label text-label-sm uppercase tracking-eyebrow ${
            light ? 'text-white/90' : 'text-light-primary dark:text-dark-primary'
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-headline text-headline-md mt-1 ${
          light ? 'text-white' : 'text-light-on-surface dark:text-dark-on-surface'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
