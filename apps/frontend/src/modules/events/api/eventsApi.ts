import type { AuthLogEvent, AuthLogsQuery, AuthLogsResponse } from '../types';

// ВРЕМЕННЫЕ ДАННЫЕ, пока на бэкенде нет GET /api/auth-logs
const user = { id: '1', login: 'trainee1', displayName: 'Стажёр 1' };
const events: AuthLogEvent[] = [
  {
    id: '3',
    occurredAt: '2026-12-21T04:42:00.000Z',
    eventType: 'LOGOUT',
    user,
    attemptedLogin: null,
    sessionId: 'a81f0c2e-5b7d-4e19-9a33-1c6f8d4402bd',
  },
  {
    id: '2',
    occurredAt: '2026-12-21T04:28:00.000Z',
    eventType: 'LOGIN_FAILED',
    user: null,
    attemptedLogin: 'guest',
    sessionId: null,
  },
  {
    id: '1',
    occurredAt: '2026-12-21T04:20:00.000Z',
    eventType: 'LOGIN_SUCCESS',
    user,
    attemptedLogin: null,
    sessionId: 'a81f0c2e-5b7d-4e19-9a33-1c6f8d4402bd',
  },
];

export function getAuthLogs({
  page,
  limit,
  userId,
  eventType,
  from,
  to,
}: AuthLogsQuery): Promise<AuthLogsResponse> {
  const found = events.filter(
    (event) =>
      (!userId || event.user?.id === userId) &&
      (!eventType || event.eventType === eventType) &&
      (!from || event.occurredAt >= from) &&
      (!to || event.occurredAt < to),
  );
  const items = found.slice((page - 1) * limit, page * limit);

  return Promise.resolve({ items, page, limit, total: found.length });
}
