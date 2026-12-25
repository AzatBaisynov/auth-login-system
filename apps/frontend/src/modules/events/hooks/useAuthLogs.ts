import { useEffect, useState } from 'react';
import { getAuthLogs } from '../api/eventsApi';
import type { AuthLogsFilters, AuthLogsResponse } from '../types';

const PAGE_SIZE = 20;

export function useAuthLogs() {
  const [filters, setFilters] = useState<AuthLogsFilters>({});
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [data, setData] = useState<AuthLogsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getAuthLogs({ ...filters, page, limit: PAGE_SIZE })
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
  }, [filters, page, refreshKey]);

  function changeFilters(next: AuthLogsFilters) {
    setIsLoading(true);
    setFilters(next);
    setPage(1);
  }

  function changePage(next: number) {
    setIsLoading(true);
    setPage(next);
  }

  function refresh() {
    setIsLoading(true);
    setRefreshKey((key) => key + 1);
  }

  return {
    data,
    error,
    isLoading,
    filters,
    changeFilters,
    changePage,
    refresh,
  };
}
