import { useUsers } from '../hooks/useUsers';
import { UsersFilters } from './UsersFilters';
import { UsersHeader } from './UsersHeader';
import { UsersPagination } from './UsersPagination';
import { UsersTable } from './UsersTable';

export function UsersPageContent() {
  const {
    filteredUsers,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    loadUsers,
  } = useUsers();

  return (
    <div className="min-h-screen bg-[#f4f7fa] text-slate-900 font-sans">
      <UsersHeader />

      <main className="max-w-6xl mx-auto px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Пользователи</h1>
          <p className="text-sm text-slate-500 mt-1">Статусы обновляются каждые 15 секунд</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <UsersFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            isLoading={isLoading}
            onRefresh={() => void loadUsers()}
          />
          <UsersTable users={filteredUsers} />
          <UsersPagination count={filteredUsers.length} />
        </div>

        <p className="text-xs text-slate-500 mt-4">
          Онлайн — связь с сервером в последние 90 секунд
        </p>
      </main>
    </div>
  );
}
