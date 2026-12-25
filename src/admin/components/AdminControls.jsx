import { ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';

export function AdminSearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search records',
  className = '',
}) {
  return (
    <div className={`relative group ${className}`}>
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-soft text-teal transition-colors group-focus-within:bg-teal group-focus-within:text-white">
        <Search className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full min-h-[44px] rounded-xl border border-border bg-ivory pl-12 pr-9 py-2 text-sm font-medium text-navy placeholder:text-slate-light transition-all hover:border-teal/45 focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate hover:bg-soft hover:text-navy transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function AdminSelect({
  value,
  onChange,
  children,
  ariaLabel,
  id,
  size = 'md',
  className = '',
  wrapperClassName = '',
}) {
  const sizeClass =
    size === 'sm'
      ? 'min-h-[36px] pl-3 pr-8 py-1.5 text-xs rounded-lg'
      : 'min-h-[44px] pl-3.5 pr-10 py-2 text-sm rounded-xl';

  return (
    <div className={`relative ${wrapperClassName}`}>
      <select
        id={id}
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
        className={`w-full appearance-none border border-border bg-ivory font-semibold text-navy transition-all hover:border-teal/50 focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15 cursor-pointer ${sizeClass} ${className}`}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-md bg-teal-soft text-teal">
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </div>
  );
}

function getVisiblePageNumbers(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  if (start > 2) pages.push('ellipsis-start');
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (end < totalPages - 1) pages.push('ellipsis-end');
  pages.push(totalPages);
  return pages;
}

export function AdminTablePagination({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50, 100],
  itemLabel = 'records',
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIndex = Math.min(safePage * pageSize, totalItems);
  const visiblePages = getVisiblePageNumbers(safePage, totalPages);

  return (
    <div className="rounded-2xl border border-border bg-surface px-4 py-3.5 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
      {/* Range Summary & Rows Per Table Selector */}
      <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3 text-xs text-slate">
        <p className="tabular-nums">
          Showing{' '}
          <span className="font-extrabold text-navy">
            {startIndex}–{endIndex}
          </span>{' '}
          of <span className="font-extrabold text-teal">{totalItems}</span> {itemLabel}
        </p>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate">
            Rows per page
          </span>
          <AdminSelect
            size="sm"
            value={pageSize}
            ariaLabel="Rows per table"
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            wrapperClassName="w-[82px]"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </AdminSelect>
        </div>
      </div>

      {/* Page Navigation Controls */}
      <div className="flex items-center justify-between sm:justify-end gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(safePage - 1)}
          disabled={safePage <= 1}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-border bg-ivory px-3 py-1.5 text-xs font-bold text-navy hover:border-teal hover:bg-teal-soft hover:text-teal disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Prev</span>
        </button>

        <div className="flex items-center gap-1 overflow-x-auto">
          {visiblePages.map((entry) =>
            typeof entry === 'string' ? (
              <span key={entry} className="px-1.5 text-xs font-bold text-slate select-none">
                …
              </span>
            ) : (
              <button
                key={entry}
                type="button"
                onClick={() => onPageChange(entry)}
                aria-current={entry === safePage ? 'page' : undefined}
                className={`min-h-[36px] min-w-[36px] rounded-xl px-2.5 text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                  entry === safePage
                    ? 'bg-[#0F1F3D] text-[#F5B942] shadow-xs'
                    : 'border border-border bg-surface text-navy hover:border-teal hover:bg-teal-soft hover:text-teal'
                }`}
              >
                {entry}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(safePage + 1)}
          disabled={safePage >= totalPages}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-border bg-ivory px-3 py-1.5 text-xs font-bold text-navy hover:border-teal hover:bg-teal-soft hover:text-teal disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
