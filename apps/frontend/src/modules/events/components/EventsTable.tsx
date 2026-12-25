import { eventStyles } from '../constants';
import { EventsFilters } from './EventsFilters';
import { EventsPagination } from './EventsPagination';
import { useEventJournal } from '../hooks/useEventJournal';
import type { EventsTableProps } from '../types';

export type { EventLogEntry } from '../types';

export function EventsTable({ entries }: EventsTableProps) {
  const journal = useEventJournal(entries);

  return (
    <section className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <EventsFilters
        isResetDisabled={journal.isResetDisabled}
        search={journal.search}
        selectedDateTime={journal.selectedDateTime}
        selectedEvent={journal.selectedEvent}
        selectedUser={journal.selectedUser}
        users={journal.users}
        onDateTimeChange={journal.setSelectedDateTime}
        onEventChange={journal.setSelectedEvent}
        onReset={journal.resetFilters}
        onSearchChange={journal.setSearch}
        onUserChange={journal.setSelectedUser}
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold tracking-[0.08em] text-slate-500 uppercase">
              <th className="px-6 py-3.5 whitespace-nowrap">Дата и время</th>
              <th className="px-6 py-3.5 whitespace-nowrap">Пользователь</th>
              <th className="px-6 py-3.5 whitespace-nowrap">Событие</th>
              <th className="px-6 py-3.5 whitespace-nowrap">Сессия</th>
            </tr>
          </thead>
          <tbody
            key={journal.currentPage}
            className="events-page-transition text-[15px] leading-6 text-slate-700"
          >
            {journal.pageEntries.length > 0 ? (
              journal.pageEntries.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50"
                >
                  <td className="px-6 py-4 font-medium whitespace-nowrap text-slate-600">
                    {entry.dateTime}
                  </td>
                  <td className="px-6 py-4 font-semibold whitespace-nowrap text-slate-800">
                    {entry.user}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${eventStyles[entry.event]}`}
                    >
                      {entry.event}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm whitespace-nowrap text-slate-500">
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
      <EventsPagination
        currentPage={journal.currentPage}
        totalPages={journal.totalPages}
        onNext={journal.nextPage}
        onPrevious={journal.previousPage}
      />
    </section>
  );
}
