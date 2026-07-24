import { cn } from '../../utils/cn';

const VARIANTS = {
  default: 'bg-slate-100 text-slate-700',
  brand: 'bg-brand-50 text-brand-700',
  strong: 'bg-[var(--color-score-strong-bg)] text-[var(--color-score-strong)]',
  moderate: 'bg-[var(--color-score-moderate-bg)] text-[var(--color-score-moderate)]',
  weak: 'bg-[var(--color-score-weak-bg)] text-[var(--color-score-weak)]',
};

export function Badge({ children, variant = 'default', className, ...props }) {
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium', VARIANTS[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}