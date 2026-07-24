import { requestChatCompletion } from './groq.service.js';
import { buildAnalysisMessages } from '../utils/prompt.js';
import { analysisSchema } from '../schemas/analysis.schema.js';
import { AppError } from '../middleware/errorHandler.js';

const MAX_ATTEMPTS = 2;

// Strips markdown code fences in case the model wraps its JSON despite
// instructions not to (response_format helps but isn't a hard guarantee
// across all Groq models).
function extractJson(raw) {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1] : raw;
  return candidate.trim();
}

/**
 * Runs the full analysis pipeline: build prompt -> call Groq -> parse ->
 * validate against analysisSchema. Retries once (a fresh completion, not
 * just a re-parse) if the model returns invalid JSON or a shape that
 * fails validation, since LLM output occasionally glitches.
 */
export async function analyzeResume({ resumeText, jobDescription }) {
  const messages = buildAnalysisMessages({ resumeText, jobDescription });

  let lastError;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const raw = await requestChatCompletion(messages);

    let parsed;
    try {
      parsed = JSON.parse(extractJson(raw));
    } catch (err) {
      lastError = new AppError('The AI returned a response that could not be parsed. Please try again.', 502);
      continue;
    }

    const result = analysisSchema.safeParse(parsed);
    if (result.success) {
      return result.data;
    }

    lastError = new AppError('The AI returned an analysis in an unexpected format. Please try again.', 502);
  }

  throw lastError;
}