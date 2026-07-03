import type { FastifyInstance } from 'fastify';

export async function registerRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ status: 'ok', version: '0.1.0' }));

  app.post('/context', async (request, reply) => {
    return { received: request.body };
  });
}
