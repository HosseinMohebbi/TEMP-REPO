import { categoriesSectionContent } from "@/Domain/Contents/CategoriesContent";

export function CategoriesSectionSkeleton() {
  return (
    <section
      id="categories"
      className="bg-surface px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      aria-busy="true"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col items-start">
            <h2 className="mb-3 text-start text-2xl font-bold text-foreground sm:text-3xl">
              {categoriesSectionContent.title}
            </h2>
            <p className="text-start text-sm leading-7 text-muted sm:text-base">
              {categoriesSectionContent.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-border bg-white"
            >
              <div className="h-20 animate-pulse bg-brand-soft/70" />
              <div className="space-y-2 p-3">
                <div className="h-4 w-2/3 animate-pulse rounded bg-border" />
                <div className="h-3 w-full animate-pulse rounded bg-border/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
