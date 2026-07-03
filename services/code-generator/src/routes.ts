import type { FastifyInstance } from 'fastify';

export async function registerRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ status: 'ok', version: '0.1.0' }));

  app.post('/generate', async (request, _reply) => {
    const payload = request.body as { workflowName?: string };
    return {
      script: `// Playwright script for workflow: ${payload.workflowName ?? 'default'}`
    };
  });
}
