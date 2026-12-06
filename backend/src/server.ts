import { Server } from 'http';
import app from './app';
import { env } from './config/env';
import { connectDatabase, disconnectDatabase } from './config/database';
import { seedInitialAdmin } from './modules/admins/admin.seed';
import { logger } from './shared/logger';

let server: Server | null = null;

async function bootstrap() {
  try {
    logger.info({ environment: env.NODE_ENV, port: env.PORT }, 'Starting Saudi E-Commerce Backend service...');

    // Connect to MongoDB
    await connectDatabase();

    // Ensure initial admin user exists in MongoDB
    await seedInitialAdmin();

    server = app.listen(env.PORT, () => {
      logger.info(
        `[SERVER] Saudi E-Commerce Backend running on port ${env.PORT} with prefix ${env.API_PREFIX} in ${env.NODE_ENV} mode`
      );
    });

    const gracefulShutdown = async (signal: string) => {
      logger.info({ signal }, `Received ${signal}. Initiating graceful shutdown...`);

      if (server) {
        server.close(async () => {
          logger.info('HTTP server closed. Terminating database connections...');
          try {
            await disconnectDatabase();
            logger.info('Graceful shutdown completed successfully.');
            process.exit(0);
          } catch (dbErr) {
            logger.error({ dbErr }, 'Error disconnecting database during shutdown');
            process.exit(1);
          }
        });

        // Force shutdown if taking longer than 10 seconds
        setTimeout(() => {
          logger.error('Forced shutdown: Timed out waiting for connections to close.');
          process.exit(1);
        }, 10000).unref();
      } else {
        await disconnectDatabase();
        process.exit(0);
      }
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    process.on('unhandledRejection', (reason: unknown) => {
      logger.fatal({ reason }, 'Unhandled Promise Rejection detected');
    });

    process.on('uncaughtException', (err: Error) => {
      logger.fatal({ err }, 'Uncaught Exception detected. Shutting down...');
      gracefulShutdown('uncaughtException');
    });
  } catch (err) {
    logger.fatal({ err }, 'Fatal startup error during bootstrap');
    process.exit(1);
  }
}

bootstrap();
