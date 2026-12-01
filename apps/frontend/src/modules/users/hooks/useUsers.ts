import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchUsersList } from '../api';
import type { MonitoredUser, UserStatus } from '../types';

export type StatusFilter = 'all' | UserStatus;

export function useUsers() {
  const [users, setUsers] = useState<MonitoredUser[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [isLoading, setIsLoading] = useState(false);

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      setUsers(await fetchUsersList());
    } catch (error) {
      console.error('Ошибка при загрузке пользователей:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();

    const intervalId = setInterval(() => {
      void loadUsers();
    }, 15000);

    return () => clearInterval(intervalId);
  }, [loadUsers]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.login.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [users, searchQuery, statusFilter]);

  return {
    filteredUsers,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    loadUsers,
  };
}
