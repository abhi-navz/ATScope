import { Card, CardHeader, CardTitle, CardDescription, Badge } from '../ui';

export function KeywordGaps({ missingKeywords, missingSkills }) {
  const hasKeywords = missingKeywords && missingKeywords.length > 0;
  const hasSkills = missingSkills && missingSkills.length > 0;

  if (!hasKeywords && !hasSkills) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Keyword &amp; skill gaps</CardTitle>
        <CardDescription>Terms from the job description not found in your resume</CardDescription>
      </CardHeader>

      <div className="space-y-4">
        {hasKeywords && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">Missing keywords</p>
            <div className="flex flex-wrap gap-2">
              {missingKeywords.map((keyword) => (
                <Badge key={keyword} variant="weak">{keyword}</Badge>
              ))}
            </div>
          </div>
        )}

        {hasSkills && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">Missing skills</p>
            <div className="flex flex-wrap gap-2">
              {missingSkills.map((skill) => (
                <Badge key={skill} variant="moderate">{skill}</Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}