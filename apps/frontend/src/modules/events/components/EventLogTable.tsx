import { EVENT_VIEW } from '../constants';
import type { AuthLogEvent } from '../types';

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'short',
  timeStyle: 'short',
});

const shortId = (id: string) => `${id.slice(0, 4)}…${id.slice(-4)}`;

export function EventLogTable({ events }: { events: AuthLogEvent[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-3">Дата и время</th>
            <th className="px-6 py-3">Пользователь</th>
            <th className="px-6 py-3">Событие</th>
            <th className="px-6 py-3">Сессия</th>
          </tr>
        </thead>
        <tbody>
          {events.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-10 text-center">
                Записей не найдено
              </td>
            </tr>
          )}
          {events.map((event) => (
            <tr key={event.id} className="border-t border-slate-100">
              <td className="px-6 py-4 whitespace-nowrap">
                {dateFormat.format(new Date(event.occurredAt))}
              </td>
              <td className="px-6 py-4">
                {event.user?.displayName ?? (
                  <>
                    Неизвестный пользователь
                    <div className="text-slate-500">
                      ({event.attemptedLogin})
                    </div>
                  </>
                )}
              </td>
              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${EVENT_VIEW[event.eventType].className}`}
                >
                  {EVENT_VIEW[event.eventType].label}
                </span>
              </td>
              <td
                className="px-6 py-4 font-mono"
                title={event.sessionId ?? undefined}
              >
                {event.sessionId ? shortId(event.sessionId) : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
