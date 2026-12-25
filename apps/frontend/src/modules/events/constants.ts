import type { AuthEventType } from './types';

export const EVENT_VIEW:Record<
  AuthEventType,
  {label:string; classname:string}
> = {
  LOGIN_SUCCESS:{
    label:"Успешный вход",
    classname: 'bg-emerald-50 text-emerald-700'
  },
  LOGIN_FAILED: {
    label:"Неудачный попытка входа",
    classname: 'bg-red-50 text-red-700'
  },
  LOGOUT: {
    label:"Выход пользоватея",
    classname: 'bg-slate-100 text-slate-700'
  },
  SESSION_EXPIRED: {
    label:"Истек срок сессии",
    classname: 'bg-amber-50 text-amber-700'
  },
};
