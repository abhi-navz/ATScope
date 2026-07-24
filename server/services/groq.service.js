import Groq from 'groq-sdk';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

// Lazily constructed so the app can still boot (and serve /api/health)
// without a key configured — only requests that actually need the AI
// fail, and with a clear message.
const client = env.groqApiKey ? new Groq({ apiKey: env.groqApiKey }) : null;

/**
 * Sends a chat completion request to Groq and returns the raw message
 * content string. All Groq SDK error types are mapped to AppError here
 * so callers (and the frontend) only ever see one consistent error shape.
 */
export async function requestChatCompletion(messages, { temperature = 0.3 } = {}) {
  if (!client) {
    throw new AppError(
      'AI analysis is not configured on the server.',
      500
    );
  }

  try {
    const completion = await client.chat.completions.create({
      model: env.groqModel,
      messages,
      temperature,
      response_format: { type: 'json_object' },
    });

    return completion.choices[0]?.message?.content ?? '';
  } catch (err) {
    if (err instanceof Groq.RateLimitError) {
      throw new AppError('The AI service is rate-limited right now. Please try again shortly.', 429);
    }
    if (err instanceof Groq.AuthenticationError) {
      throw new AppError('AI service authentication failed. Check the server\'s GROQ_API_KEY.', 500);
    }
    if (err instanceof Groq.APIConnectionTimeoutError) {
      throw new AppError('The AI service took too long to respond. Please try again.', 504);
    }
    if (err instanceof Groq.APIConnectionError) {
      throw new AppError('Could not reach the AI service. Check your internet connection and try again.', 503);
    }
    if (err instanceof Groq.InternalServerError) {
      throw new AppError('The AI service is temporarily unavailable. Please try again shortly.', 502);
    }
    if (err instanceof Groq.BadRequestError) {
      throw new AppError('The AI service rejected the request. The resume or job description may be too long.', 400);
    }

    throw err;
  }
}