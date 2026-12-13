import express from 'express';
import { config } from './config/env.js';
import { requestId } from './middleware/request-id.js';
import { requestLogger } from './middleware/request-logger.js';
import { requireJson } from './middleware/require-json.js';
import { notFound } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';
import { createUsersRouter } from './routes/users.routes.js';
import legacyUsersRoutes from './routes/legacy-users.routes.js';

export function createApp({ usersController }) {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 'loopback');
  app.use(requestId);

  if (!config.isTest) app.use(requestLogger);

  app.use(requireJson);
  app.use(express.json({ limit: config.bodyLimit }));

  app.get('/health', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Users API is running',
    });
  });

  app.use('/api/users', legacyUsersRoutes);
  app.use('/api/v1/users', createUsersRouter(usersController));

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

export default createApp;
