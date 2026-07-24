import app from './app.js';
import { env, assertRequiredEnv } from './config/env.js';

assertRequiredEnv();

app.listen(env.port, () => {
  console.log(`🚀 ResumeIQ API running on http://localhost:${env.port}`);
});
