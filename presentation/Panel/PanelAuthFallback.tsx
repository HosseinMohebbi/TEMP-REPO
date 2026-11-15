const PanelAuthFallback = () => {
  return (
    <div className="flex min-h-screen">
      <aside className="h-screen w-[22.5rem] shrink-0 bg-brand" />
      <main className="min-h-0 min-w-0 flex-1 bg-surface">
        <div className="h-14 border-b border-border bg-white" />
        <div className="p-3 sm:p-4 lg:p-6">
          <div className="h-28 animate-pulse rounded-2xl bg-brand/20" />
        </div>
      </main>
    </div>
  );
};

export default PanelAuthFallback;
