const PanelAuthFallback = () => {
  return (
    <div
      dir="rtl"
      className="grid h-screen w-full max-w-full grid-cols-1 overflow-hidden sm:grid-cols-[19.125rem_minmax(0,1fr)]"
    >
      <div className="hidden min-w-0 bg-brand sm:block" />
      <main className="min-h-0 min-w-0 overflow-hidden bg-surface">
        <div className="h-14 border-b border-border bg-white" />
        <div className="min-h-0 min-w-0 overflow-x-hidden p-3 sm:p-4 lg:p-6">
          <div className="h-28 animate-pulse rounded-2xl bg-brand/20" />
        </div>
      </main>
    </div>
  );
};

export default PanelAuthFallback;
