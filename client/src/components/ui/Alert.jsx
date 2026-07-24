import { AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const VARIANTS = {
  error: { wrapper: 'bg-rose-50 border-rose-200 text-rose-700', icon: AlertCircle },
  info: { wrapper: 'bg-brand-50 border-brand-200 text-brand-700', icon: Info },
  success: { wrapper: 'bg-[var(--color-score-strong-bg)] border-green-200 text-[var(--color-score-strong)]', icon: CheckCircle2 },
};

export function Alert({ children, variant = 'error', className, ...props }) {
  const { wrapper, icon: Icon } = VARIANTS[variant];

  return (
    <div className={cn('flex items-start gap-3 rounded-xl border p-4 text-sm', wrapper, className)} {...props}>
      <Icon className="mt-0.5 h-4 w-4 shrink" />
      <div>{children}</div>
    </div>
  );
}