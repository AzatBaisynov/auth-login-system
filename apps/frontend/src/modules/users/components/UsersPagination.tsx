interface UsersPaginationProps {
  count: number;
}

export function UsersPagination({ count }: UsersPaginationProps) {
  return (
    <div className="px-4 py-4 border-t border-slate-100 flex flex-col items-center gap-3 text-sm text-slate-500 sm:flex-row sm:justify-between sm:px-6">
      <div>{count > 0 ? `1–${count} из ${count}` : '0 из 0'}</div>
      <div className="flex items-center gap-1.5">
        <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button className="w-8 h-8 rounded-lg bg-blue-600 text-white font-medium">1</button>
        <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
