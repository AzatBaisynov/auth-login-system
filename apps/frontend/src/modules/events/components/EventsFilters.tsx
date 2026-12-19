import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { EVENT_TYPES, filterSelectClassName } from '../constants';
import type { EventFilter } from '../types';

type EventsFiltersProps = {
  isResetDisabled: boolean;
  search: string;
  selectedDateTime: string;
  selectedEvent: EventFilter;
  selectedUser: string;
  users: string[];
  onDateTimeChange: (value: string) => void;
  onEventChange: (value: EventFilter) => void;
  onReset: () => void;
  onSearchChange: (value: string) => void;
  onUserChange: (value: string) => void;
};

export function EventsFilters({
  isResetDisabled,
  search,
  selectedDateTime,
  selectedEvent,
  selectedUser,
  users,
  onDateTimeChange,
  onEventChange,
  onReset,
  onSearchChange,
  onUserChange,
}: EventsFiltersProps) {
  return (
    <div className="grid grid-cols-1 gap-4 border-b border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-5">
      <label className="flex flex-1 flex-col gap-1.5 text-xs font-semibold tracking-wide text-slate-600 uppercase">
        Поиск
        <Input
          value={search}
          className="h-10 bg-white text-sm font-normal tracking-normal text-slate-800 normal-case transition duration-150 ease-out placeholder:text-slate-400 focus:scale-[1.01] focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none motion-reduce:focus:scale-100"
          placeholder="Имя пользователя или ID сессии"
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold tracking-wide text-slate-600 uppercase">
        Пользователь
        <select
          value={selectedUser}
          className={filterSelectClassName}
          onChange={(event) => onUserChange(event.target.value)}
        >
          <option value="all">Все пользователи</option>
          {users.map((user) => (
            <option key={user} value={user}>
              {user}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold tracking-wide text-slate-600 uppercase">
        Тип события
        <select
          value={selectedEvent}
          className={filterSelectClassName}
          onChange={(event) => onEventChange(event.target.value as EventFilter)}
        >
          <option value="all">Все события</option>
          {EVENT_TYPES.map((eventType) => (
            <option key={eventType} value={eventType}>
              {eventType}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold tracking-wide text-slate-600 uppercase">
        Дата и время
        <Input
          type="datetime-local"
          value={selectedDateTime}
          className="h-10 bg-white text-sm font-normal tracking-normal text-slate-700 normal-case transition duration-150 ease-out focus:scale-[1.01] focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none motion-reduce:focus:scale-100"
          onChange={(event) => onDateTimeChange(event.target.value)}
        />
      </label>
      <Button
        type="button"
        className="h-10 self-end rounded-md border border-slate-300 !bg-white !text-sm !font-semibold whitespace-nowrap !text-slate-700 transition duration-150 ease-out hover:scale-[1.02] hover:!bg-slate-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
        onClick={onReset}
        disabled={isResetDisabled}
      >
        Сбросить
      </Button>
    </div>
  );
}
