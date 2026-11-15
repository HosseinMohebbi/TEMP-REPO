type PlaceholderPageProps = {
  title: string;
};

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center shadow-sm">
      <h1 className="text-lg font-bold text-foreground">{title}</h1>
      <p className="mt-2 text-sm text-muted">این بخش به‌زودی فعال می‌شود.</p>
    </div>
  );
}
