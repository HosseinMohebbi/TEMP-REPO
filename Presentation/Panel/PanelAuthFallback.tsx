const PanelAuthFallback = () => {
  return (
    <div className="flex h-screen w-full max-w-full overflow-hidden">
      <aside className="hidden h-screen w-[22.5rem] shrink-0 bg-brand lg:block" />
      <main className="min-h-0 min-w-0 flex-1 overflow-hidden bg-surface">
        <div className="h-14 border-b border-border bg-white" />
        <div className="min-h-0 min-w-0 overflow-x-hidden p-3 sm:p-4 lg:p-6">
          <div className="h-28 animate-pulse rounded-2xl bg-brand/20" />
        </div>
      </main>
    </div>
  );
};

export default PanelAuthFallback;
