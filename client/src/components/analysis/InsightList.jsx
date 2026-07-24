import { CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../ui';

const VARIANTS = {
  strength: { icon: CheckCircle2, iconClass: 'text-[var(--color-score-strong)]' },
  weakness: { icon: AlertTriangle, iconClass: 'text-[var(--color-score-moderate)]' },
  improvement: { icon: Lightbulb, iconClass: 'text-brand-600' },
};

export function InsightList({ title, items, variant }) {
  const { icon: Icon, iconClass } = VARIANTS[variant];

  if (!items || items.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-slate-600">
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}