export const DemoBadge = () => (
  <div className="pointer-events-none fixed right-4 bottom-4 z-40 sm:right-5 sm:bottom-5">
    <div
      className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/95 px-3.5 py-2 text-xs font-medium text-[var(--color-ink-secondary)] backdrop-blur-sm"
      style={{ boxShadow: '0 10px 28px -12px rgba(18, 32, 46, 0.16)' }}
    >
      <span
        className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
        aria-hidden="true"
      />
      <span>Customizable Demo · Creative Realm Designs</span>
    </div>
  </div>
);
