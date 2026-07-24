import { RotateCcw, FileDown } from 'lucide-react';
import { Card, Button } from '../ui';
import { ScoreOverview } from './ScoreOverview';
import { InsightList } from './InsightList';
import { KeywordGaps } from './KeywordGaps';
import { BulletRewrites } from './BulletRewrites';

export function AnalysisResults({ analysis, fileName, onReset }) {
  const {
    atsScore, jobMatchScore, summary, strengths, weaknesses,
    missingKeywords, missingSkills, improvements, bulletPointSuggestions,
  } = analysis;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Analysis complete</h1>
          {fileName && <p className="mt-1 text-sm text-slate-500">{fileName}</p>}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={RotateCcw} onClick={onReset}>
            Analyze another
          </Button>
          {/* Wired up in Phase 6 */}
          <Button icon={FileDown}>Download report</Button>
        </div>
      </div>

      <ScoreOverview atsScore={atsScore} jobMatchScore={jobMatchScore} />

      <Card>
        <p className="text-sm leading-relaxed text-slate-600">{summary}</p>
      </Card>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <InsightList title="Strengths" items={strengths} variant="strength" />
        <InsightList title="Weaknesses" items={weaknesses} variant="weakness" />
      </div>

      <InsightList title="Suggested improvements" items={improvements} variant="improvement" />
      <KeywordGaps missingKeywords={missingKeywords} missingSkills={missingSkills} />
      <BulletRewrites suggestions={bulletPointSuggestions} />
    </div>
  );
}