import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { container } from './config/inversify.config';
import { TYPES } from './config/types';
import { App } from './app';
import { Database } from './database/database';

// Load environment variables
dotenv.config();

/**
 * Initialize and start the server
 * This is the entry point of the application
 */
async function startServer(): Promise<void> {
  try {
    // Connect to database
    const database = container.get<Database>(TYPES.Database);
    await database.connect();

    // Create Express app instance
    const app = express();

    // Initialize application
    const application = container.get<App>(TYPES.App);
    application.initialize(app);

    // Start server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Start the server
startServer();

