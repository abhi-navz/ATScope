import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const SIZES = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-10 w-10' };

export function LoadingSpinner({ size = 'md', className, label }) {
  return (
    <div className={cn('inline-flex flex-col items-center gap-3', className)}>
      <Loader2 className={cn('animate-spin text-brand-600', SIZES[size])} />
      {label && <p className="text-sm text-slate-500">{label}</p>}
    </div>
  );
}