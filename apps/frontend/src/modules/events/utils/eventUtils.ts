import type { EventJournalFilters, EventLogEntry } from '../types';

export function parseEventDate(dateTime: string) {
  const [date, time] = dateTime.split(', ');
  const [day, month, year] = date.split('.').map(Number);
  const [hours, minutes] = time.split(':').map(Number);

  return new Date(year, month - 1, day, hours, minutes).getTime();
}

function parseDateTimeFilter(value: string, endOfDay = false) {
  if (!value) return null;

  const [date, time] = value.split('T');
  const [year, month, day] = date.split('-').map(Number);
  const [hours = endOfDay ? 23 : 0, minutes = endOfDay ? 59 : 0] = time
    ? time.split(':').map(Number)
    : [];
  return new Date(
    year,
    month - 1,
    day,
    hours,
    minutes,
    endOfDay && !time ? 59 : 0,
    endOfDay && !time ? 999 : 0,
  ).getTime();
}

export function getUniqueUsers(entries: EventLogEntry[]) {
  return [...new Set(entries.map((entry) => entry.user))].sort(
    (first, second) => first.localeCompare(second, 'ru'),
  );
}

export function filterEventEntries(
  entries: EventLogEntry[],
  filters: EventJournalFilters,
) {
  const normalizedSearch = filters.search.trim().toLowerCase();
  const selectedDateTime = parseDateTimeFilter(filters.selectedDateTime);

  return entries.filter((entry) => {
    const eventTimestamp = parseEventDate(entry.dateTime);
    const matchesSearch =
      normalizedSearch.length === 0 ||
      entry.user.toLowerCase().includes(normalizedSearch) ||
      entry.session.toLowerCase().includes(normalizedSearch);
    const matchesEvent =
      filters.selectedEvent === 'all' || entry.event === filters.selectedEvent;
    const matchesUser =
      filters.selectedUser === 'all' || entry.user === filters.selectedUser;
    const matchesDateTime =
      selectedDateTime === null || eventTimestamp === selectedDateTime;

    return matchesSearch && matchesEvent && matchesUser && matchesDateTime;
  });
}

export function sortEventEntries(entries: EventLogEntry[]) {
  return [...entries].sort(
    (first, second) =>
      parseEventDate(second.dateTime) - parseEventDate(first.dateTime),
  );
}
