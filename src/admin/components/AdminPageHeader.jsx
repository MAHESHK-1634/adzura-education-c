export function AdminPageHeader({ eyebrow, title, description, actions = null }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 pb-5 sm:pb-6 border-b border-border">
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-1 font-heading text-xl sm:text-[28px] font-extrabold text-navy tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-xs sm:text-sm text-slate max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 shrink-0 [&>*:only-child]:col-span-2">
          {actions}
        </div>
      )}
    </div>
  );
}
