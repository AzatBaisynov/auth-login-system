import { useMemo, useState } from 'react';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

export type EventType = 'Вход' | 'Выход' | 'Регистрация' | 'Смена пароля';

export type EventLogEntry = {
  id: string;
  dateTime: string;
  user: string;
  event: EventType;
  session: string;
};

function formatEventDate(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0');

  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function createTestEntries(): EventLogEntry[] {
  const now = new Date();
  const dateFromNow = (minutesAgo: number) => {
    const date = new Date(now);
    date.setMinutes(date.getMinutes() - minutesAgo);
    return formatEventDate(date);
  };

  return [
    {
      id: 'event-1',
      dateTime: dateFromNow(0),
      user: 'Иван Петров',
      event: 'Вход',
      session: 'sess_8f3a2c',
    },
    {
      id: 'event-2',
      dateTime: dateFromNow(12),
      user: 'Анна Смирнова',
      event: 'Смена пароля',
      session: 'sess_4b7d91',
    },
    {
      id: 'event-3',
      dateTime: dateFromNow(27),
      user: 'Михаил Иванов',
      event: 'Регистрация',
      session: 'sess_2c6e44',
    },
    {
      id: 'event-4',
      dateTime: dateFromNow(45),
      user: 'Иван Петров',
      event: 'Выход',
      session: 'sess_8f3a2c',
    },
    {
      id: 'event-5',
      dateTime: dateFromNow(70),
      user: 'Артём Вольт',
      event: 'Вход',
      session: 'sess_5d1a9e',
    },
    {
      id: 'event-6',
      dateTime: dateFromNow(95),
      user: 'Макс Найт',
      event: 'Регистрация',
      session: 'sess_7c4f20',
    },
    {
      id: 'event-7',
      dateTime: dateFromNow(120),
      user: 'Даниэль Фрост',
      event: 'Смена пароля',
      session: 'sess_9b6e31',
    },
  ];
}

const eventStyles: Record<EventType, string> = {
  Вход: 'bg-emerald-50 text-emerald-700',
  Выход: 'bg-slate-100 text-slate-600',
  Регистрация: 'bg-blue-50 text-blue-700',
  'Смена пароля': 'bg-amber-50 text-amber-700',
};

const PAGE_SIZE = 20;

type EventFilter = EventType | 'all';
const ALL_USERS = 'all';
const filterSelectClassName =
  'h-10 rounded-md border border-gray-300 bg-white px-3 text-sm font-normal normal-case tracking-normal text-slate-700 transition duration-150 ease-out focus:scale-[1.01] focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none motion-reduce:focus:scale-100';

function parseEventDate(dateTime: string) {
  const [date, time] = dateTime.split(', ');
  const [day, month, year] = date.split('.').map(Number);
  const [hours, minutes] = time.split(':').map(Number);

  return new Date(year, month - 1, day, hours, minutes).getTime();
}

function parseDateFilter(value: string, endOfDay = false) {
  if (!value) {
    return null;
  }

  const [year, month, day] = value.split('-').map(Number);
  return new Date(
    year,
    month - 1,
    day,
    endOfDay ? 23 : 0,
    endOfDay ? 59 : 0,
    endOfDay ? 59 : 0,
    endOfDay ? 999 : 0,
  ).getTime();
}

type EventsTableProps = {
  entries?: EventLogEntry[];
};

export function EventsTable({ entries }: EventsTableProps) {
  const [defaultEntries] = useState(createTestEntries);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<EventFilter>('all');
  const [selectedUser, setSelectedUser] = useState(ALL_USERS);
  const [selectedDate, setSelectedDate] = useState('');
  const sourceEntries = entries ?? defaultEntries;

  const users = useMemo(
    () =>
      [...new Set(sourceEntries.map((entry) => entry.user))].sort((first, second) =>
        first.localeCompare(second, 'ru'),
      ),
    [sourceEntries],
  );

  const filteredEntries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const selectedDayStart = parseDateFilter(selectedDate);
    const selectedDayEnd = parseDateFilter(selectedDate, true);

    return sourceEntries.filter((entry) => {
      const eventTimestamp = parseEventDate(entry.dateTime);
      const matchesSearch =
        normalizedSearch.length === 0 ||
        entry.user.toLowerCase().includes(normalizedSearch) ||
        entry.session.toLowerCase().includes(normalizedSearch);
      const matchesEvent =
        selectedEvent === 'all' || entry.event === selectedEvent;
      const matchesUser =
        selectedUser === ALL_USERS || entry.user === selectedUser;
      const matchesDate =
        selectedDayStart === null ||
        (eventTimestamp >= selectedDayStart &&
          eventTimestamp <= selectedDayEnd!);

      return (
        matchesSearch &&
        matchesEvent &&
        matchesUser &&
        matchesDate
      );
    });
  }, [search, selectedDate, selectedEvent, selectedUser, sourceEntries]);

  const sortedEntries = useMemo(
    () =>
      [...filteredEntries].sort(
        (first, second) =>
          parseEventDate(second.dateTime) - parseEventDate(first.dateTime),
      ),
    [filteredEntries],
  );

  const totalPages = Math.max(1, Math.ceil(sortedEntries.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const pageEntries = sortedEntries.slice(
    (safeCurrentPage - 1) * PAGE_SIZE,
    safeCurrentPage * PAGE_SIZE,
  );

  return (
    <section className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="grid grid-cols-1 gap-4 border-b border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-5">
        <label className="flex flex-1 flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
          Поиск
          <Input
            value={search}
            className="h-10 bg-white text-sm font-normal normal-case tracking-normal text-slate-800 placeholder:text-slate-400 transition duration-150 ease-out focus:scale-[1.01] focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none motion-reduce:focus:scale-100"
            placeholder="Имя пользователя или ID сессии"
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
          Пользователь
          <select
            value={selectedUser}
            className={filterSelectClassName}
            onChange={(event) => {
              setSelectedUser(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value={ALL_USERS}>Все пользователи</option>
            {users.map((user) => (
              <option key={user} value={user}>
                {user}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
          Тип события
          <select
            value={selectedEvent}
            className={filterSelectClassName}
            onChange={(event) => {
              setSelectedEvent(event.target.value as EventFilter);
              setCurrentPage(1);
            }}
          >
            <option value="all">Все события</option>
            <option value="Вход">Вход</option>
            <option value="Выход">Выход</option>
            <option value="Регистрация">Регистрация</option>
            <option value="Смена пароля">Смена пароля</option>
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
          Дата
          <Input
            type="date"
            value={selectedDate}
            className="h-10 bg-white text-sm font-normal normal-case tracking-normal text-slate-700 transition duration-150 ease-out focus:scale-[1.01] focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none motion-reduce:focus:scale-100"
            onChange={(event) => {
              setSelectedDate(event.target.value);
              setCurrentPage(1);
            }}
          />
        </label>
        <Button
          type="button"
          className="h-10 self-end whitespace-nowrap rounded-md border border-slate-300 !bg-white !text-sm !font-semibold !text-slate-700 transition duration-150 ease-out hover:scale-[1.02] hover:!bg-slate-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
          onClick={() => {
            setSearch('');
            setSelectedUser(ALL_USERS);
            setSelectedEvent('all');
            setSelectedDate('');
            setCurrentPage(1);
          }}
          disabled={
            search.length === 0 &&
            selectedUser === ALL_USERS &&
            selectedEvent === 'all' &&
            selectedDate.length === 0
          }
        >
          Сбросить
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
              <th className="whitespace-nowrap px-6 py-3.5">Дата и время</th>
              <th className="whitespace-nowrap px-6 py-3.5">Пользователь</th>
              <th className="whitespace-nowrap px-6 py-3.5">Событие</th>
              <th className="whitespace-nowrap px-6 py-3.5">Сессия</th>
            </tr>
          </thead>
          <tbody
            key={safeCurrentPage}
            className="events-page-transition text-[15px] leading-6 text-slate-700"
          >
            {pageEntries.length > 0 ? (
              pageEntries.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50"
                >
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-600">
                    {entry.dateTime}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-800">
                    {entry.user}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${eventStyles[entry.event]}`}
                    >
                      {entry.event}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-mono text-sm text-slate-500">
                    {entry.session}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  className="px-6 py-10 text-center text-sm text-slate-500"
                  colSpan={4}
                >
                  Записей не найдено
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50/50 px-6 py-4">
        <button
          type="button"
          className="min-w-24 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition duration-150 ease-out hover:scale-[1.02] hover:bg-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
          disabled={safeCurrentPage === 1}
          onClick={() => setCurrentPage(Math.max(1, safeCurrentPage - 1))}
        >
          Назад
        </button>
        <span className="text-sm font-medium text-slate-500">
          Страница {safeCurrentPage} из {totalPages}
        </span>
        <button
          type="button"
          className="min-w-24 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition duration-150 ease-out hover:scale-[1.02] hover:bg-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
          disabled={safeCurrentPage === totalPages}
          onClick={() => setCurrentPage(Math.min(totalPages, safeCurrentPage + 1))}
        >
          Вперёд
        </button>
      </div>
    </section>
  );
}
