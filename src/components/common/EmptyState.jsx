import { SearchX } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  title = 'No matching results found',
  description = 'Try clearing one or more filters or searching with a different college name or course.',
  actionLabel = 'Reset Filters',
  onAction,
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center shadow-card">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-soft text-teal border border-teal/20">
        <SearchX className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-xl font-bold text-navy">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate leading-relaxed">
        {description}
      </p>
      {onAction && (
        <div className="mt-6">
          <Button variant="outline" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
