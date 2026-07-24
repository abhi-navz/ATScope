import { cn } from '../../utils/cn';

const BACKGROUNDS = { white: 'bg-white', subtle: 'bg-slate-50', brand: 'bg-brand-900' };

export function Section({
  children, eyebrow, title, subtitle, background = 'white',
  className, containerClassName, ...props
}) {
  const isDark = background === 'brand';

  return (
    <section className={cn('w-full py-16 sm:py-24', BACKGROUNDS[background], className)} {...props}>
      <div className={cn('mx-auto max-w-6xl px-6', containerClassName)}>
        {(eyebrow || title || subtitle) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && (
              <p className={cn('mb-3 text-sm font-semibold uppercase tracking-wide', isDark ? 'text-brand-300' : 'text-brand-600')}>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className={cn('font-display text-3xl font-bold sm:text-4xl', isDark ? 'text-white' : 'text-slate-900')}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={cn('mt-4 text-lg', isDark ? 'text-brand-100' : 'text-slate-500')}>{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}