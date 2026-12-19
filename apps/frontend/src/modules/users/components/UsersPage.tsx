import { useCurrentUser } from '@/modules/auth/hooks/useCurrentUser';
import { Pagination } from '@/shared/ui/Pagination';
import { useUsers } from '../hooks/useUsers';
import { UsersFilters } from './UsersFilters';
import { UsersTable } from './UsersTable';

// Шапку и кнопку «Выйти» рисует ProtectedRoute (AppHeader), здесь только контент
export function UsersPageContent() {
  const currentUser = useCurrentUser();
  const {
    data,
    error,
    isLoading,
    searchQuery,
    statusFilter,
    changeSearch,
    changeStatus,
    changePage,
    refresh,
  } = useUsers();

  return (
    <section className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Пользователи
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Статусы обновляются каждые 15 секунд
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <UsersFilters
          searchQuery={searchQuery}
          onSearchChange={changeSearch}
          statusFilter={statusFilter}
          onStatusChange={changeStatus}
          isLoading={isLoading}
          onRefresh={refresh}
        />

        {error && (
          <p role="alert" className="px-6 py-3 text-sm text-red-600">
            {error}. Показаны последние загруженные данные.
          </p>
        )}

        {!data && isLoading && (
          <p className="px-6 py-10 text-center">Загрузка...</p>
        )}

        {data && (
          <>
            <UsersTable users={data.items} currentUserId={currentUser.id} />
            <Pagination
              page={data.page}
              limit={data.limit}
              total={data.total}
              onPageChange={changePage}
            />
          </>
        )}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Онлайн — связь с сервером в последние 90 секунд
      </p>
    </section>
  );
}
