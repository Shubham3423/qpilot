import type { FastifyInstance } from 'fastify';
import type { RecordedSession } from '@qpilot/types';

const sessions: RecordedSession[] = [];

export async function registerRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ status: 'ok', version: '0.1.0' }));

  app.get('/sessions', async () => ({ sessions }));

  app.post('/records', async (request, reply) => {
    const payload = request.body as Record<string, unknown>;
    const session: RecordedSession = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: (payload.sessionName as string) ?? 'unnamed session',
      createdAt: new Date().toISOString(),
      events: (payload.events as any[]) ?? []
    };
    sessions.push(session);
    reply.status(201).send(session);
  });
}
