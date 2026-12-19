type EventsPaginationProps = {
  currentPage: number;
  totalPages: number;
  onNext: () => void;
  onPrevious: () => void;
};

export function EventsPagination({
  currentPage,
  totalPages,
  onNext,
  onPrevious,
}: EventsPaginationProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50/50 px-6 py-4">
      <button
        type="button"
        className="min-w-24 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition duration-150 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-sm active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none motion-reduce:transform-none motion-reduce:transition-none"
        disabled={currentPage === 1}
        onClick={onPrevious}
      >
        Назад
      </button>
      <span className="text-sm font-medium text-slate-500">
        Страница {currentPage} из {totalPages}
      </span>
      <button
        type="button"
        className="min-w-24 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition duration-150 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-sm active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none motion-reduce:transform-none motion-reduce:transition-none"
        disabled={currentPage === totalPages}
        onClick={onNext}
      >
        Вперёд
      </button>
    </div>
  );
}
