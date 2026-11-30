import { EventsTable } from '@/modules/events/components/EventsTable';

export function EventsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
          Журнал событий
        </h1>
        <EventsTable />
      </div>
    </main>
  );
}
