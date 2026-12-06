/**
 * Cross-Origin Resource Sharing (CORS) Policy
 */
import { CorsOptions } from 'cors';
import { env } from './env';

const allowedOrigins = [env.CLIENT_CUSTOMER_URL, env.CLIENT_ADMIN_URL];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || env.NODE_ENV === 'development') {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};
