import type { Dispatch, SetStateAction } from 'react';
import type { StatusFilter } from '../hooks/useUsers';

interface UsersFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: Dispatch<SetStateAction<StatusFilter>>;
  isLoading: boolean;
  onRefresh: () => void;
}

export function UsersFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  isLoading,
  onRefresh,
}: UsersFiltersProps) {
  return (
    <div className="p-4 flex flex-col gap-3 border-b border-slate-100 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative w-full sm:w-72">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Имя или логин"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => onStatusChange(event.target.value as StatusFilter)}
          className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer sm:w-auto"
        >
          <option value="all">Все статусы</option>
          <option value="online">Онлайн</option>
          <option value="offline">Оффлайн</option>
        </select>
      </div>

      <button
        onClick={onRefresh}
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition disabled:opacity-50 sm:w-auto"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}>
          <path d="M20 7v5h-5M4 17v-5h5" />
          <path d="M5.64 9a7 7 0 0 1 11.55-2.6L20 12M4 12l2.81 5.6A7 7 0 0 0 18.36 15" />
        </svg>
        <span>Обновить</span>
      </button>
    </div>
  );
}
