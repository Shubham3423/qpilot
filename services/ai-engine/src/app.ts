import { fastify } from 'fastify';
import cors from '@fastify/cors';
import { logger, loadConfig } from '@qpilot/shared';
import { registerRoutes } from './routes';

export function buildService() {
  const config = loadConfig();
  const app = fastify({ logger: { level: process.env.LOG_LEVEL ?? 'info' } });
  app.register(cors, { origin: true });
  app.decorate('config', config);
  app.addHook('onSend', async (_request, _reply, payload) => payload);
  app.setErrorHandler((error, _request, reply) => {
    logger.error(error);
    void reply.status(error.statusCode ?? 500).send({
      status: 'error',
      message: error.message ?? 'Internal server error'
    });
  });
  registerRoutes(app);
  return app;
}
