import React from 'react';
import { cn } from '../../lib/utils';

type BadgeVariant = 'neutral' | 'primary' | 'safe' | 'caution' | 'high' | 'severe';

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  neutral:
    'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant',
  primary:
    'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container',
  safe: 'bg-risk-safe text-on-risk-safe',
  caution: 'bg-risk-caution text-on-risk-caution',
  high: 'bg-risk-high text-on-risk-high',
  severe: 'bg-risk-severe text-on-risk-severe',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap',
        BADGE_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
}
