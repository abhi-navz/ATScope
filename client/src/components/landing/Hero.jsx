import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileText, Sparkles } from 'lucide-react';
import { Button, Card, Badge, ProgressCircle } from '../ui';

export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-120"
        style={{
          background:
            'radial-gradient(closest-side, rgba(37,99,235,0.10), rgba(37,99,235,0))',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-20 sm:py-28 lg:grid-cols-2">
        <div className="animate-slide-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1">
            <Sparkles className="h-3.5 w-3.5 text-brand-600" />
            <span className="text-xs font-medium text-brand-700">AI-powered ATS analysis</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Know your resume's ATS score{' '}
            <span className="text-brand-600">before a recruiter does.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-slate-500">
            Upload your resume, paste a job description, and get an instant score,
            keyword gap analysis, and rewritten bullet points — all in under a minute.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" icon={ArrowRight} iconPosition="right" onClick={() => navigate('/analyze')}>
              Analyze my resume
            </Button>
            <Button size="lg" variant="outline" icon={FileText} onClick={() => navigate('/analyze')}>
              See a sample report
            </Button>
          </div>

          <p className="mt-4 text-sm text-slate-400">No sign-up. No resume stored. Just the analysis.</p>
        </div>

        <div className="animate-fade-in">
          <Card className="mx-auto max-w-md shadow-xl shadow-slate-200/70" padding="lg">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-slate-900">Resume Analysis</p>
                <p className="text-xs text-slate-400">senior_frontend_resume.pdf</p>
              </div>
              <Badge variant="strong">Strong match</Badge>
            </div>

            <div className="flex items-center justify-around border-y border-slate-100 py-6">
              <ProgressCircle score={84} label="ATS Score" />
              <ProgressCircle score={78} label="Job Match" />
            </div>

            <div className="mt-6 space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Missing keywords</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="weak">CI/CD</Badge>
                <Badge variant="weak">GraphQL</Badge>
                <Badge variant="moderate">Team leadership</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}