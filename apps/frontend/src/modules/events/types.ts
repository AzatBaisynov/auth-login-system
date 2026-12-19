export type EventType = 'Вход' | 'Выход' | 'Регистрация' | 'Смена пароля';

export type EventFilter = EventType | 'all';

export type EventLogEntry = {
  id: string;
  dateTime: string;
  user: string;
  event: EventType;
  session: string;
};

export type EventsTableProps = {
  entries?: EventLogEntry[];
};

export type EventJournalFilters = {
  search: string;
  selectedUser: string;
  selectedEvent: EventFilter;
  selectedDateTime: string;
};
