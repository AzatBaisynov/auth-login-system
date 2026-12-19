import type { MonitoredUser } from '../types';

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
});
const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

function isSameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

// «Сегодня, 10:42» / «Вчера, 17:20» / «12.12.2026, 09:05»
function formatLastSeen(iso: string | null) {
  if (!iso) return '—';

  const date = new Date(iso);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const time = timeFormatter.format(date);
  if (isSameDay(date, today)) return `Сегодня, ${time}`;
  if (isSameDay(date, yesterday)) return `Вчера, ${time}`;
  return `${dateFormatter.format(date)}, ${time}`;
}

function StatusBadge({ status }: { status: MonitoredUser['status'] }) {
  const isOnline = status === 'online';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
        isOnline
          ? 'bg-emerald-50 text-emerald-700'
          : 'bg-slate-100 text-slate-600'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-slate-400'}`}
      />
      {isOnline ? 'Онлайн' : 'Оффлайн'}
    </span>
  );
}

interface UsersTableProps {
  users: MonitoredUser[];
  currentUserId: string;
}

export function UsersTable({ users, currentUserId }: UsersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200/80 bg-[#f8fafc] text-xs font-semibold text-slate-700">
            <th className="px-6 py-3.5">Пользователь</th>
            <th className="px-6 py-3.5">Логин</th>
            <th className="px-6 py-3.5">Статус</th>
            <th className="px-6 py-3.5">Последняя связь</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {users.map((user) => (
            <tr key={user.id} className="transition hover:bg-slate-50/70">
              <td className="px-6 py-4 font-semibold text-slate-900">
                <div className="flex items-center gap-2.5">
                  <span>{user.displayName}</span>
                  {user.id === currentUserId && (
                    <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-600">
                      Вы
                    </span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 text-slate-600">{user.login}</td>
              <td className="px-6 py-4">
                <StatusBadge status={user.status} />
              </td>
              <td className="px-6 py-4 text-slate-600">
                {formatLastSeen(user.lastSeenAt)}
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan={4} className="py-8 text-center text-slate-400">
                Пользователи не найдены
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
