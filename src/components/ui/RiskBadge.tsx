import React from 'react';

export type RiskLevel = 'safe' | 'caution' | 'high' | 'severe';

const RISK_STYLES: Record<RiskLevel, { bg: string; icon: string }> = {
  safe: { bg: 'bg-risk-safe text-on-risk-safe', icon: 'check_circle' },
  caution: { bg: 'bg-risk-caution text-on-risk-caution', icon: 'info' },
  high: { bg: 'bg-risk-high text-on-risk-high', icon: 'warning' },
  severe: { bg: 'bg-risk-severe text-on-risk-severe', icon: 'report' },
};

interface RiskBadgeProps {
  level: RiskLevel;
  label: string;
  icon?: string;
  className?: string;
}

/**
 * Semantic risk badge. Per safety rules, never animated and never relies on colour alone.
 */
export function RiskBadge({ level, label, icon, className = '' }: RiskBadgeProps) {
  const style = RISK_STYLES[level];
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${style.bg} ${className}`}
    >
      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
        {icon ?? style.icon}
      </span>
      <span>{label}</span>
    </span>
  );
}
