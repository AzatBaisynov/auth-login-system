
import { useEffect, useState } from 'react';
import { getUsers } from '@/modules/users/api/usersApi';
import type { MonitoredUser } from '@/modules/users/types';
import { EVENT_VIEW } from '../constants';
import type { AuthEventType, AuthLogsFilters } from '../types';

interface EventLogFiltersProps {
  filters: AuthLogsFilters;
  onChange: (filters: AuthLogsFilters) => void;
  onRefresh: () => void;
}

const fieldClass = 'h-10 rounded-lg border border-slate-200 bg-white px-3';

const toIso = (value: string) =>
  value ? new Date(value).toISOString() : undefined;

export function EventLogFilters({
  filters,
  onChange,
  onRefresh,
}: EventLogFiltersProps) {
  const [users, setUsers] = useState<MonitoredUser[]>([]);

  useEffect(() => {
    getUsers({ page: 1, limit: 100 })
      .then((response) => setUsers(response.items))
      .catch(() => setUsers([]));
  }, []);

  return (
    <form className="flex flex-wrap items-center gap-3 p-4 text-sm">
      <select
        aria-label="Пользователь"
        className={fieldClass}
        value={filters.userId ?? ''}
        onChange={(e) =>
          onChange({ ...filters, userId: e.target.value || undefined })
        }
      >
        <option value="">Все пользователи</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.displayName}
          </option>
        ))}
      </select>

      <select
        aria-label="Тип события"
        className={fieldClass}
        value={filters.eventType ?? ''}
        onChange={(e) =>
          onChange({
            ...filters,
            eventType: (e.target.value || undefined) as
              AuthEventType | undefined,
          })
        }
      >
        <option value="">Все события</option>
        {Object.entries(EVENT_VIEW).map(([type, { label }]) => (
          <option key={type} value={type}>
            {label}
          </option>
        ))}
      </select>

      <label className="flex items-center gap-2">
        С
        <input
          type="datetime-local"
          className={fieldClass}
          onChange={(e) =>
            onChange({ ...filters, from: toIso(e.target.value) })
          }
        />
      </label>
      <label className="flex items-center gap-2">
        По
        <input
          type="datetime-local"
          className={fieldClass}
          onChange={(e) => onChange({ ...filters, to: toIso(e.target.value) })}
        />
      </label>

      <button
        type="reset"
        className="ml-auto text-[#005ce6]"
        onClick={() => onChange({})}
      >
        Сбросить
      </button>
      <button
        type="button"
        className="h-10 rounded-lg bg-[#005ce6] px-4 font-semibold text-white"
        onClick={onRefresh}
      >
        Обновить
      </button>
    </form>
  );
}
