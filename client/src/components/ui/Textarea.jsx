import { useId } from 'react';
import { cn } from '../../utils/cn';

export function Textarea({ label, helperText, error, className, id, rows = 6, ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={cn(
          'w-full resize-none rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400',
          'transition-colors duration-150',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
          error ? 'border-rose-400' : 'border-slate-300',
          className
        )}
        aria-invalid={!!error}
        aria-describedby={error || helperText ? `${inputId}-note` : undefined}
        {...props}
      />
      {(error || helperText) && (
        <p id={`${inputId}-note`} className={cn('mt-1.5 text-xs', error ? 'text-rose-600' : 'text-slate-500')}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}