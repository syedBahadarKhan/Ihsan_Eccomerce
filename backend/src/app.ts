import express, { Application, Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { pinoHttp } from 'pino-http';
import { randomUUID } from 'crypto';
import { corsOptions } from './config/cors';
import { env } from './config/env';
import { logger } from './shared/logger';
import { globalRateLimiter } from './middleware/rateLimit.middleware';
import { errorMiddleware } from './middleware/error.middleware';
import { notFoundMiddleware } from './middleware/notFound.middleware';
import { databaseService } from './config/database';
import apiRouter from './routes';

const app: Application = express();

// 1. Correlation ID Middleware & Request Logging
app.use((req: Request, res: Response, next) => {
  const correlationId = (req.headers['x-correlation-id'] as string) || randomUUID();
  req.headers['x-correlation-id'] = correlationId;
  res.setHeader('x-correlation-id', correlationId);
  next();
});

if (env.NODE_ENV !== 'test') {
  app.use(
    pinoHttp({
      logger,
      genReqId: (req) => (req.headers['x-correlation-id'] as string) || randomUUID()
    })
  );
}

// 2. Standard HTTP Security & Compression
app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// 3. Global Rate Limiter
app.use(globalRateLimiter);

// 4. Health & Readiness Endpoints
app.get('/api/v1/health', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'healthy',
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime())
    }
  });
});

app.get('/api/v1/health/ready', (_req: Request, res: Response) => {
  const dbHealth = databaseService.getHealth();
  const isReady = dbHealth.ready;

  const responsePayload = {
    success: isReady,
    data: {
      ready: isReady,
      service: 'saudi-ecommerce-backend',
      timestamp: new Date().toISOString(),
      database: dbHealth
    }
  };

  res.status(isReady ? 200 : 503).json(responsePayload);
});

// 5. Modular API Routes
app.use(env.API_PREFIX, apiRouter);

// 6. Centralized 404 & Error Handlers
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
