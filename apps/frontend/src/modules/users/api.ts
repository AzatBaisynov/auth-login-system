import type { MonitoredUser } from './types';

const MOCK_USERS: MonitoredUser[] = [
  { id: '1', name: 'Стажёр 1', login: 'trainee1', status: 'online', lastSeenAt: 'Сегодня, 10:42', isCurrentUser: true },
  { id: '2', name: 'Стажёр 2', login: 'trainee2', status: 'online', lastSeenAt: 'Сегодня, 10:42' },
  { id: '3', name: 'Стажёр 3', login: 'trainee3', status: 'offline', lastSeenAt: 'Сегодня, 10:35' },
  { id: '4', name: 'Стажёр 4', login: 'trainee4', status: 'offline', lastSeenAt: 'Вчера, 17:20' },
  { id: '5', name: 'Стажёр 5', login: 'trainee5', status: 'offline', lastSeenAt: null },
];

export async function fetchUsersList(): Promise<MonitoredUser[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_USERS;
}
