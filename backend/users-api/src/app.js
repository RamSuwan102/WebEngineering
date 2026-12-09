import express from 'express';
import usersRoutes from './routes/users.routes.js';
import { requestId } from './middleware/request-id.js';
import { requestLogger } from './middleware/request-logger.js';
import { notFound } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';
import { config } from './config/env.js';

const app = express();

app.use(requestId);
app.use(requestLogger);

app.use(express.json({
  limit: config.bodyLimit,
}));

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Users API is running',
  });
});

app.use('/api/users', usersRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;