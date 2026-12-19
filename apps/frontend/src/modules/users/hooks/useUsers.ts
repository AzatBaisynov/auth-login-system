import { useEffect, useState } from 'react';
import { useDebounce } from '@/shared/lib/useDebounce';
import { getUsers } from '../api/usersApi';
import type { StatusFilter, UsersResponse } from '../types';

const PAGE_SIZE = 20;
const REFRESH_INTERVAL_MS = 15_000;
export function useUsers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [data, setData] = useState<UsersResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const debouncedSearch = useDebounce(searchQuery.trim(), 300);

  useEffect(() => {
    let active = true;

    getUsers({
      page,
      limit: PAGE_SIZE,
      search: debouncedSearch || undefined,
      status: statusFilter === 'all' ? undefined : statusFilter,
    })
      .then((response) => {
        if (!active) return;
        setData(response);
        setError(null);
      })
      .catch((caught: unknown) => {
        if (!active) return;
        setError(
          caught instanceof Error ? caught.message : 'Не удалось загрузить',
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, debouncedSearch, statusFilter, refreshKey]);

  useEffect(() => {
    const intervalId = setInterval(
      () => setRefreshKey((key) => key + 1),
      REFRESH_INTERVAL_MS,
    );
    return () => clearInterval(intervalId);
  }, []);

  function changeSearch(value: string) {
    setSearchQuery(value);
    setPage(1);
  }

  function changeStatus(value: StatusFilter) {
    setStatusFilter(value);
    setPage(1);
  }

  function changePage(nextPage: number) {
    setIsLoading(true);
    setPage(nextPage);
  }

  function refresh() {
    setIsLoading(true);
    setRefreshKey((key) => key + 1);
  }

  return {
    data,
    error,
    isLoading,
    searchQuery,
    statusFilter,
    changeSearch,
    changeStatus,
    changePage,
    refresh,
  };
}
