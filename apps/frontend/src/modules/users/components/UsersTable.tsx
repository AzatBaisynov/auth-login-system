import type { MonitoredUser } from '../types';

interface UsersTableProps {
  users: MonitoredUser[];
}

export function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left border-collapse">
        <thead>
          <tr className="bg-[#f8fafc] border-b border-slate-200/80 text-xs font-semibold text-slate-700">
            <th className="py-3.5 px-6">Пользователь</th>
            <th className="py-3.5 px-6">Логин</th>
            <th className="py-3.5 px-6">Статус</th>
            <th className="py-3.5 px-6">Последняя связь</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-slate-50/70 transition">
              <td className="py-4 px-6 font-semibold text-slate-900">
                <div className="flex items-center gap-2.5">
                  <span>{user.name}</span>
                  {user.isCurrentUser && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-600 rounded-md">
                      Вы
                    </span>
                  )}
                </div>
              </td>
              <td className="py-4 px-6 text-slate-600">{user.login}</td>
              <td className="py-4 px-6">
                {user.status === 'online' ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Онлайн
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                    <span className="w-2 h-2 rounded-full bg-slate-400" />
                    Оффлайн
                  </span>
                )}
              </td>
              <td className="py-4 px-6 text-slate-600">{user.lastSeenAt ?? '—'}</td>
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
