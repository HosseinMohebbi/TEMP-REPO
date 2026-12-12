import { connection } from "next/server";
import { GetCategoriesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCategoriesServiceOutputDTO";
import { GetCategoriesService } from "@/Application/Attributes/Services/GetCategoriesService";
import { categoriesSectionContent } from "@/Domain/Contents/CategoriesContent";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";

function isHangingPromiseRejection(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    (error as { digest?: string }).digest === "HANGING_PROMISE_REJECTION"
  );
}

export async function CategoriesSection() {
  await connection();

  let categories: GetCategoriesServiceOutputDTO[] = [];
  let errorMessage: string | null = null;

  try {
    categories = await new GetCategoriesService(new HttpServer()).GetCategories();
  } catch (error) {
    if (isHangingPromiseRejection(error)) {
      throw error;
    }

    console.error("Failed to load categories:", error);
    errorMessage =
      error instanceof Error
        ? error.message
        : "بارگذاری گروه‌های کالا ناموفق بود.";
  }

  return (
    <section
      id="categories"
      className="bg-surface px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col items-start">
            {/* <div className="mb-3">
              <SectionBadge>{categoriesSectionContent.badge}</SectionBadge>
            </div> */}
            <h2 className="mb-3 text-start text-2xl font-bold text-foreground sm:text-3xl">
              {categoriesSectionContent.title}
            </h2>
            <p className="text-start text-sm leading-7 text-muted sm:text-base">
              {categoriesSectionContent.description}
            </p>
          </div>

          <a
            href="#login"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            {categoriesSectionContent.cta}
          </a>
        </div>

        {errorMessage ? (
          <p className="rounded-xl border border-border bg-white px-4 py-3 text-sm leading-7 text-brand">
            {errorMessage}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <article
                key={category.Id}
                className="overflow-hidden rounded-xl border border-border bg-white"
              >
                <div
                  className="flex h-20 items-center justify-center bg-gradient-to-br from-brand-soft to-surface-warm"
                  aria-hidden
                >
                  <span className="rounded-full bg-white/70 px-2 py-0.5 text-[10px] text-brand-muted">
                    تصویر به‌زودی
                  </span>
                </div>
                <div className="p-3">
                  <h3 className="mb-0.5 text-sm font-bold text-foreground">
                    {category.Name}
                  </h3>
                  <p className="text-xs leading-5 text-muted">
                    {category.Description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
