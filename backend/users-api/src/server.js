import app from './app.js';
import { config } from './config/env.js';

const server = app.listen(config.port, config.host, () => {
  console.log(
    `Server running at http://${config.host}:${config.port}`
  );
});

const shutdown = (signal) => {
  console.log(`${signal} received. Shutting down...`);

  server.close(() => {
    console.log('Server closed successfully');
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));