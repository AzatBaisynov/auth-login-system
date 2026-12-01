export function UsersHeader() {
  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 sm:px-8 sm:py-0 sm:min-h-16 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-8 sm:h-full">
        <div className="flex items-center gap-2.5 font-bold text-base sm:text-lg text-slate-900">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 shrink-0 text-blue-600">
            <path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3" />
          </svg>
          <span>Мониторинг пользователей</span>
        </div>

        <nav className="flex items-center gap-4 h-10 sm:gap-6 sm:h-full text-sm font-medium">
          <button className="h-full whitespace-nowrap border-b-2 border-blue-600 text-blue-600 px-1">
            Пользователи
          </button>
          <button className="h-full whitespace-nowrap border-b-2 border-transparent text-slate-500 hover:text-slate-800 px-1">
            Журнал событий
          </button>
        </nav>
      </div>

      <div className="flex w-full items-center justify-between gap-4 text-sm sm:w-auto sm:justify-start">
        <span className="font-medium text-slate-700">Стажёр 1</span>
        <button className="px-4 py-1.5 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition">
          Выйти
        </button>
      </div>
    </header>
  );
}
