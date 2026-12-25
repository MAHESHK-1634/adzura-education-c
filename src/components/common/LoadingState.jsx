export function LoadingState({ message = 'Loading educational resources...' }) {
  return (
    <div
      className="rounded-2xl border border-border bg-surface p-8 text-center shadow-card"
      role="status"
      aria-live="polite"
    >
      <div className="mx-auto flex h-10 w-10 items-center justify-center">
        <span className="h-7 w-7 animate-spin rounded-full border-3 border-teal-soft border-t-teal" />
      </div>
      <p className="mt-3 text-sm font-medium text-slate">{message}</p>
    </div>
  );
}
