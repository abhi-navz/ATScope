import { cn } from '../../utils/cn';

const PADDING = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' };

export function Card({ children, padding = 'md', hoverable = false, className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200 bg-white',
        hoverable && 'transition-all duration-200 hover:shadow-lg hover:shadow-slate-200/60 hover:-translate-y-0.5',
        PADDING[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }) {
  return <div className={cn('mb-4', className)} {...props}>{children}</div>;
}

export function CardTitle({ children, className, ...props }) {
  return (
    <h3 className={cn('font-display text-lg font-semibold text-slate-900', className)} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ children, className, ...props }) {
  return <p className={cn('mt-1 text-sm text-slate-500', className)} {...props}>{children}</p>;
}