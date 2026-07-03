import type { FastifyInstance } from 'fastify';

export async function registerRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ status: 'ok', version: '0.1.0' }));

  app.post('/execute', async (request, _reply) => {
    const payload = request.body as { script?: string };
    return { status: 'executing', output: `Executed script with ${payload.script?.length ?? 0} characters` };
  });
}
