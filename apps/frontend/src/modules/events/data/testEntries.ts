import type { EventLogEntry } from '../types';

function formatEventDate(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0');

  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function createTestEntries(): EventLogEntry[] {
  const now = new Date();
  const dateFromNow = (minutesAgo: number) => {
    const date = new Date(now);
    date.setMinutes(date.getMinutes() - minutesAgo);
    return formatEventDate(date);
  };

  const entries: EventLogEntry[] = [
    {
      id: 'event-1',
      dateTime: dateFromNow(0),
      user: 'Иван Петров',
      event: 'Вход',
      session: 'sess_8f3a2c',
    },
    {
    id: 'event-2',
      dateTime: dateFromNow(19),
      user: 'Анна Смирнова',
      event: 'Смена пароля',
      session: 'sess_4b7d91',
    },
    {
      id: 'event-3',
      dateTime: dateFromNow(47),
      user: 'Михаил Иванов',
      event: 'Регистрация',
      session: 'sess_2c6e44',
    },
    {
      id: 'event-4',
      dateTime: dateFromNow(86),
      user: 'Иван Петров',
      event: 'Выход',
      session: 'sess_8f3a2c',
    },
    {
      id: 'event-5',
      dateTime: dateFromNow(173),
      user: 'Артём Вольт',
      event: 'Вход',
      session: 'sess_5d1a9e',
    },
    {
      id: 'event-6',
      dateTime: dateFromNow(421),
      user: 'Макс Найт',
      event: 'Регистрация',
      session: 'sess_7c4f20',
    },
    {
      id: 'event-7',
      dateTime: dateFromNow(1572),
      user: 'Даниэль Фрост',
      event: 'Смена пароля',
      session: 'sess_9b6e31',
    },
  ];

  entries[3].user = 'Ольга Кузнецова';
  return entries;
}
