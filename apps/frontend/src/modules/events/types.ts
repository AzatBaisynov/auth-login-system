import type { Paginated } from '@/shared/api/types';

export type AuthEventType =
  'LOGIN_SUCCESS' | 'LOGOUT' | 'LOGIN_FAILED' | 'SESSION_EXPIRED';

export interface AuthLogEvent {
  id: string;
  occurredAt: string;
  eventType: AuthEventType;
  user: {
    id: string;
    login: string;
    displayName: string;
  } | null;
  attemptedLogin: string | null;
  sessionId: string | null;
}
export interface AuthLogsFilters {
  userId?: string;
  eventType?: AuthEventType;
  from?: string;
  to?: string;
}

export interface AuthLogsQuery extends AuthLogsFilters {
  page: number;
  limit: number;
}

export type AuthLogsResponse = Paginated<AuthLogEvent>;
