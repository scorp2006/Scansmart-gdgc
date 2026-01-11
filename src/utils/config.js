// API Configuration
// Uses environment variables from EAS Secrets during build
// For local testing: temporarily add your keys here, but DON'T commit them
export const config = {
  HUGGINGFACE_API_KEY: process.env.HUGGINGFACE_API_KEY || '',
  PERPLEXITY_API_KEY: process.env.PERPLEXITY_API_KEY || '',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
};
