import { ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '../ui';

export function BulletRewrites({ suggestions }) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Suggested bullet point rewrites</CardTitle>
        <CardDescription>Stronger phrasing for a few lines worth tightening up</CardDescription>
      </CardHeader>

      <div className="space-y-4">
        {suggestions.map((suggestion, i) => (
          <div key={i} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-sm text-slate-400 line-through decoration-slate-300">{suggestion.original}</p>
            <div className="mt-2 flex items-start gap-2">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <p className="text-sm font-medium text-slate-800">{suggestion.improved}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}