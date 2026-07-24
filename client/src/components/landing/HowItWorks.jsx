import { Section, Card } from '../ui';

const STEPS = [
  { number: '01', title: 'Upload your resume', description: 'Drop in a PDF. We parse the text server-side — nothing is stored after your session.' },
  { number: '02', title: 'Paste a job description', description: 'Optional, but this is what powers the job match score and missing-keyword detection.' },
  { number: '03', title: 'Get your analysis', description: 'ATS score, strengths, gaps, and rewritten bullet points — ready to act on immediately.' },
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="Process"
      title="Three steps, about a minute"
      subtitle="No account, no dashboard to learn — just the analysis you came for."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {STEPS.map((step) => (
          <Card key={step.number} className="relative">
            <span className="font-display text-3xl font-bold text-brand-100">{step.number}</span>
            <h3 className="mt-3 font-display font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{step.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}