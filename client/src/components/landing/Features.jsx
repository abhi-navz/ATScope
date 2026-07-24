import { ScanSearch, ListChecks, PenLine, FileDown } from 'lucide-react';
import { Section, Card } from '../ui';

const FEATURES = [
  { icon: ScanSearch, title: 'ATS-style scoring', description: 'Get a 0-100 score modeled on how applicant tracking systems parse and rank real resumes.' },
  { icon: ListChecks, title: 'Job match analysis', description: 'Paste any job description to see exactly which keywords and skills your resume is missing.' },
  { icon: PenLine, title: 'Rewritten bullet points', description: 'Get AI-suggested rewrites for weak bullet points — stronger verbs, quantified impact.' },
  { icon: FileDown, title: 'Downloadable report', description: 'Export a clean, professional PDF summary you can reference while updating your resume.' },
];

export function Features() {
  return (
    <Section
      id="features"
      background="subtle"
      eyebrow="What you get"
      title="Everything you need before you hit apply"
      subtitle="Built to catch what a human skim-read misses — the same signals an ATS looks for."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <Card key={feature.title} hoverable>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50">
              <feature.icon className="h-5 w-5 text-brand-600" />
            </div>
            <h3 className="font-display font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{feature.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}