import React from 'react';
import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { cn } from '../../lib/utils';

export type RiskLevel = 'safe' | 'caution' | 'high' | 'severe';

const RISK_STYLES: Record<RiskLevel, { bg: string; Icon: React.ComponentType<{ className?: string }> }> = {
  safe: { bg: 'bg-risk-safe text-on-risk-safe', Icon: CheckCircle2 },
  caution: { bg: 'bg-risk-caution text-on-risk-caution', Icon: Info },
  high: { bg: 'bg-risk-high text-on-risk-high', Icon: AlertTriangle },
  severe: { bg: 'bg-risk-severe text-on-risk-severe', Icon: ShieldAlert },
};

interface RiskBadgeProps {
  level: RiskLevel;
  label: string;
  icon?: string;
  className?: string;
}

/**
 * Semantic risk badge. Never animated; always pairs colour + icon + text.
 */
export function RiskBadge({ level, label, className = '' }: RiskBadgeProps) {
  const { bg, Icon } = RISK_STYLES[level];
  return (
    <span
      role="status"
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap',
        bg,
        className
      )}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
