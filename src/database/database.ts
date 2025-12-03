import { injectable } from 'inversify';
import mongoose from 'mongoose';

/**
 * Database connection manager
 * Handles MongoDB connection using Mongoose
 */
@injectable()
export class Database {
  /**
   * Connect to MongoDB database
   * Uses connection string from environment variable MONGODB_URI
   */
  async connect(): Promise<void> {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/notification-preferences';
    
    try {
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB successfully');
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
  }

  /**
   * Disconnect from MongoDB database
   */
  async disconnect(): Promise<void> {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

