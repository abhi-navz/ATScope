import { ProgressCircle, Card } from '../ui';

export function ScoreOverview({ atsScore, jobMatchScore }) {
  const hasJobMatch = jobMatchScore !== null && jobMatchScore !== undefined;

  return (
    <Card padding="lg">
      <div className={`flex items-center justify-around ${!hasJobMatch ? 'flex-col gap-4 sm:flex-row' : ''}`}>
        <ProgressCircle score={atsScore} label="ATS Score" size="lg" />
        {hasJobMatch ? (
          <ProgressCircle score={jobMatchScore} label="Job Match" size="lg" />
        ) : (
          <div className="max-w-45 text-center text-sm text-slate-400">
            Paste a job description next time to get a Job Match score and keyword gap analysis.
          </div>
        )}
      </div>
    </Card>
  );
}