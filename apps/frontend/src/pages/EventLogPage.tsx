import { EventLogFilters } from '@/modules/events/components/EventLogFilters';
import { EventLogTable } from '@/modules/events/components/EventLogTable';
import { useAuthLogs } from '@/modules/events/hooks/useAuthLogs';
import { Pagination } from '@/shared/ui/Pagination';

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

export function EventLogPage() {
  const {
    data,
    error,
    isLoading,
    filters,
    changeFilters,
    changePage,
    refresh,
  } = useAuthLogs();

  return (
    <section className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Журнал событий
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        История входов и завершения сессий
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <EventLogFilters
          filters={filters}
          onChange={changeFilters}
          onRefresh={refresh}
        />
        {error && (
          <p role="alert" className="px-6 py-3 text-sm text-red-600">
            {error}{' '}
            <button type="button" className="underline" onClick={refresh}>
              Повторить
            </button>
          </p>
        )}
        {isLoading && <p className="px-6 py-3 text-sm">Загрузка...</p>}

        {data && (
          <>
            <EventLogTable events={data.items} />
            <Pagination
              page={data.page}
              limit={data.limit}
              total={data.total}
              onPageChange={changePage}
            />
          </>
        )}
      </div>

      <p className="mt-3 text-sm text-slate-500">Часовой пояс: {timeZone}</p>
    </section>
  );
}
