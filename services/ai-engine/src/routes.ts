import type { FastifyInstance } from 'fastify';

export async function registerRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ status: 'ok', version: '0.1.0' }));

  app.post('/prompt', async (request, _reply) => {
    const payload = request.body as { prompt?: string };
    return { result: `Received prompt: ${payload.prompt ?? 'empty'}` };
  });
}
