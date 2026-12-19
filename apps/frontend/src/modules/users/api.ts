import type { MonitoredUser } from './types';

const MOCK_USERS: MonitoredUser[] = [
  {
    id: '1',
    name: 'Семен 1',
    login: '1',
    status: 'online',
    lastSeenAt: 'Сегодня, 10:42',
    isCurrentUser: true,
  },
  {
    id: '2',
    name: 'Антон 2',
    login: '2',
    status: 'online',
    lastSeenAt: 'Сегодня, 10:42',
  },
  {
    id: '3',
    name: 'Артур 3',
    login: '3',
    status: 'offline',
    lastSeenAt: 'Сегодня, 10:35',
  },
  {
    id: '4',
    name: 'Олег 4',
    login: '4',
    status: 'offline',
    lastSeenAt: 'Вчера, 17:20',
  },
  { id: '5', name: 'Саша 5', login: '5', status: 'offline', lastSeenAt: null },
];

export async function fetchUsersList(): Promise<MonitoredUser[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_USERS;
}
