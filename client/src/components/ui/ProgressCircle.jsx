import { cn } from '../../utils/cn';

const SIZES = {
  sm: { box: 64, stroke: 6, text: 'text-sm' },
  md: { box: 96, stroke: 7, text: 'text-xl' },
  lg: { box: 140, stroke: 9, text: 'text-3xl' },
};

function bandFor(score) {
  if (score >= 75) return { stroke: 'var(--color-score-strong)', label: 'Strong' };
  if (score >= 50) return { stroke: 'var(--color-score-moderate)', label: 'Moderate' };
  return { stroke: 'var(--color-score-weak)', label: 'Needs work' };
}

export function ProgressCircle({ score = 0, size = 'md', label, className }) {
  const { box, stroke, text } = SIZES[size];
  const { stroke: color, label: bandLabel } = bandFor(score);

  const radius = (box - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(Math.max(score, 0), 100) / 100) * circumference;

  return (
    <div className={cn('inline-flex flex-col items-center gap-2', className)}>
      <div className="relative" style={{ width: box, height: box }}>
        <svg width={box} height={box} className="-rotate-90">
          <circle cx={box / 2} cy={box / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
          <circle
            cx={box / 2}
            cy={box / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn('font-display font-bold text-slate-900', text)}>{score}</span>
        </div>
      </div>
      {label && (
        <div className="text-center">
          <p className="text-sm font-medium text-slate-700">{label}</p>
          <p className="text-xs text-slate-400">{bandLabel}</p>
        </div>
      )}
    </div>
  );
}