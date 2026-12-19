import type { EventType } from './types';

export const PAGE_SIZE = 20;
export const ALL_USERS = 'all';

export const EVENT_TYPES: EventType[] = [
  'Вход',
  'Выход',
  'Регистрация',
  'Смена пароля',
];

export const eventStyles: Record<EventType, string> = {
  Вход: 'bg-emerald-50 text-emerald-700',
  Выход: 'bg-slate-100 text-slate-600',
  Регистрация: 'bg-blue-50 text-blue-700',
  'Смена пароля': 'bg-amber-50 text-amber-700',
};

export const filterSelectClassName =
  'h-10 rounded-md border border-gray-300 bg-white px-3 text-sm font-normal normal-case tracking-normal text-slate-700 transition duration-150 ease-out focus:scale-[1.01] focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 motion-reduce:transition-none motion-reduce:focus:scale-100';
