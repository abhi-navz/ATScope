import dotenv from 'dotenv';

dotenv.config();

// Single source of truth for environment variables. Every other file
// should import from here instead of touching process.env directly —
// this keeps env access auditable and makes missing-var bugs obvious
// at startup instead of at runtime deep in some service.
export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  groqApiKey: process.env.GROQ_API_KEY,
  groqModel: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  maxUploadSizeMb: Number(process.env.MAX_UPLOAD_SIZE_MB || 5),
};

export function assertRequiredEnv() {
  const missing = [];
  if (!env.groqApiKey) missing.push('GROQ_API_KEY');

  if (missing.length > 0) {
    console.warn(
      `⚠️  Missing environment variables: ${missing.join(', ')}. ` +
        'AI analysis features will fail until these are set in server/.env'
    );
  }
}
