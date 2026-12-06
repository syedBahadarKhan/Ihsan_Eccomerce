/**
 * Security & Hashing Configuration
 */
export const securityConfig = {
  bcryptSaltRounds: 12,
  rateLimiting: {
    windowMs: 15 * 60 * 1000,
    maxRequests: 300
  }
};
