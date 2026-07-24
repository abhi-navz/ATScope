import { ScanLine } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-600">
            <ScanLine className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-sm font-semibold text-slate-700">ATScope</span>
        </div>
        <p className="text-sm text-slate-400">
          Built as a portfolio project. Not affiliated with any ATS vendor.
        </p>
      </div>
    </footer>
  );
}