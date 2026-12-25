import { useMemo, useState } from 'react';
import { ALL_USERS, PAGE_SIZE } from '../constants';
import { createTestEntries } from '../data/testEntries';
import {
  filterEventEntries,
  getUniqueUsers,
  sortEventEntries,
} from '../utils/eventUtils';
import type { EventFilter, EventLogEntry } from '../types';

export function useEventJournal(entries?: EventLogEntry[]) {
  const [defaultEntries] = useState(createTestEntries);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<EventFilter>('all');
  const [selectedUser, setSelectedUser] = useState(ALL_USERS);
  const [selectedDateTime, setSelectedDateTime] = useState('');
  const sourceEntries = entries ?? defaultEntries;

  const users = useMemo(() => getUniqueUsers(sourceEntries), [sourceEntries]);
  const filteredEntries = useMemo(
    () =>
      filterEventEntries(sourceEntries, {
        search,
        selectedUser,
        selectedEvent,
        selectedDateTime,
      }),
    [search, selectedDateTime, selectedEvent, selectedUser, sourceEntries],
  );
  const sortedEntries = useMemo(
    () => sortEventEntries(filteredEntries),
    [filteredEntries],
  );
  const totalPages = Math.max(1, Math.ceil(sortedEntries.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const pageEntries = sortedEntries.slice(
    (safeCurrentPage - 1) * PAGE_SIZE,
    safeCurrentPage * PAGE_SIZE,
  );
  const resetPage = () => setCurrentPage(1);

  return {
    currentPage: safeCurrentPage,
    isResetDisabled:
      search.length === 0 &&
      selectedUser === ALL_USERS &&
      selectedEvent === 'all' &&
      selectedDateTime.length === 0,
    nextPage: () => setCurrentPage(Math.min(totalPages, safeCurrentPage + 1)),
    pageEntries,
    previousPage: () => setCurrentPage(Math.max(1, safeCurrentPage - 1)),
    resetFilters: () => {
      setSearch('');
      setSelectedUser(ALL_USERS);
      setSelectedEvent('all');
      setSelectedDateTime('');
      resetPage();
    },
    search,
    selectedDateTime,
    selectedEvent,
    selectedUser,
    setSearch: (value: string) => {
      setSearch(value);
      resetPage();
    },
    setSelectedDateTime: (value: string) => {
      setSelectedDateTime(value);
      resetPage();
    },
    setSelectedEvent: (value: EventFilter) => {
      setSelectedEvent(value);
      resetPage();
    },
    setSelectedUser: (value: string) => {
      setSelectedUser(value);
      resetPage();
    },
    totalPages,
    users,
  };
}
