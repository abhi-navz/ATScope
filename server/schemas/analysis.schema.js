import { z } from 'zod';

// This is the contract between the AI's raw text output and the rest of
// the app. If Groq's response doesn't match this shape — wrong types,
// missing fields, score out of range — we reject it here rather than
// forwarding garbage to the frontend.
export const analysisSchema = z.object({
  atsScore: z.number().int().min(0).max(100),
  // Nullable: job match can only be scored when a job description was
  // provided. Absent JD -> the model is instructed to return null here.
  jobMatchScore: z.number().int().min(0).max(100).nullable(),
  summary: z.string().min(1),
  strengths: z.array(z.string()).min(1),
  weaknesses: z.array(z.string()).min(1),
  missingKeywords: z.array(z.string()).default([]),
  missingSkills: z.array(z.string()).default([]),
  improvements: z.array(z.string()).min(1),
  bulletPointSuggestions: z
    .array(
      z.object({
        original: z.string(),
        improved: z.string(),
      })
    )
    .default([]),
});