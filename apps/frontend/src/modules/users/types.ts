import type { Paginated } from '@/shared/api/types';

export type UserStatus = 'online' | 'offline';
export type StatusFilter = 'all' | UserStatus;

// Формат из ТЗ: GET /api/users → items[]
export interface MonitoredUser {
  id: string;
  login: string;
  displayName: string;
  status: UserStatus;
  lastSeenAt: string | null; // ISO-дата, форматируем при выводе
}

export interface UsersQuery {
  page: number;
  limit: number;
  search?: string;
  status?: UserStatus;
}

export interface UsersResponse extends Paginated<MonitoredUser> {
  serverTime: string;
}
