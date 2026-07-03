import type { FastifyInstance } from 'fastify';
import type { RecordedEvent, RecordingSession } from '@qpilot/types';
import { InvalidSessionStateError, InMemoryRecordingSessionRepository, RecordingService, UnknownSessionError } from './domain';

const service = new RecordingService(new InMemoryRecordingSessionRepository());

export async function registerRoutes(app: FastifyInstance) {
  app.get('/health', async () => ({ status: 'ok', version: '0.1.0' }));

  app.get('/sessions', async () => ({ sessions: service.getAllSessions?.() ?? [] }));

  app.post('/sessions', async (request, _reply) => {
    const payload = request.body as { name?: string };
    const session = service.createSession(payload.name ?? 'unnamed session');
    return { session };
  });

  app.post('/sessions/:sessionId/start', async (request, _reply) => {
    const { sessionId } = request.params as { sessionId: string };
    return { session: service.startSession(sessionId) };
  });

  app.post('/sessions/:sessionId/events', async (request, _reply) => {
    const { sessionId } = request.params as { sessionId: string };
    const event = request.body as RecordedEvent;
    return { session: service.appendEvent(sessionId, event) };
  });

  app.post('/sessions/:sessionId/stop', async (request, _reply) => {
    const { sessionId } = request.params as { sessionId: string };
    return { session: service.stopSession(sessionId) };
  });

  app.get('/sessions/:sessionId', async (request, _reply) => {
    const { sessionId } = request.params as { sessionId: string };
    return { session: service.getSession(sessionId) };
  });

  app.get('/sessions/:sessionId/journey', async (request, _reply) => {
    const { sessionId } = request.params as { sessionId: string };
    return { journey: service.generateJourney(sessionId) };
  });

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof UnknownSessionError || error instanceof InvalidSessionStateError) {
      void reply.status(400).send({ status: 'error', message: error.message, code: error.code });
      return;
    }

    void reply.status(500).send({ status: 'error', message: 'Internal server error' });
  });
}
