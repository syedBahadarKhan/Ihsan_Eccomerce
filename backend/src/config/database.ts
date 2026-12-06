import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../shared/logger';

interface DatabaseHealth {
  status: 'connected' | 'disconnected' | 'connecting' | 'disconnecting' | 'uninitialized';
  ready: boolean;
  host?: string;
  name?: string;
}

class DatabaseService {
  private isConnected = false;

  public async connect(uri?: string): Promise<void> {
    const targetUri = uri || env.MONGODB_URI;

    if (this.isConnected && mongoose.connection.readyState === 1) {
      logger.info('MongoDB connection already established.');
      return;
    }

    try {
      mongoose.connection.on('connected', () => {
        this.isConnected = true;
        logger.info({ host: mongoose.connection.host, db: mongoose.connection.name }, 'MongoDB connected successfully');
      });

      mongoose.connection.on('error', (err) => {
        this.isConnected = false;
        logger.error({ err }, 'MongoDB runtime error');
      });

      mongoose.connection.on('disconnected', () => {
        this.isConnected = false;
        logger.warn('MongoDB disconnected');
      });

      await mongoose.connect(targetUri, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        maxPoolSize: 10
      });

      this.isConnected = true;
    } catch (error) {
      this.isConnected = false;
      logger.error({ error }, 'Failed to connect to MongoDB');
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      this.isConnected = false;
      logger.info('MongoDB disconnected gracefully');
    }
  }

  public getHealth(): DatabaseHealth {
    const states: Record<number, DatabaseHealth['status']> = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting'
    };

    const readyState = mongoose.connection.readyState;
    const status = states[readyState] || 'uninitialized';

    return {
      status,
      ready: readyState === 1,
      host: mongoose.connection.host || undefined,
      name: mongoose.connection.name || undefined
    };
  }
}

export const databaseService = new DatabaseService();
export const connectDatabase = (uri?: string) => databaseService.connect(uri);
export const disconnectDatabase = () => databaseService.disconnect();
