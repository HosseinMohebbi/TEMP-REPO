import Link from "next/link";
import type { ProductMainCategoryItemDTO } from "@/Application/Products/Services/ProductMainCategoriesService";

export type CategoriesBarProps = {
  categories: ProductMainCategoryItemDTO[];
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  className?: string;
};

function buildHref(input: {
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
}): string {
  const params = new URLSearchParams();
  const search = input.search?.trim() ?? "";

  if (search) {
    params.set("search", search);
  }
  if (input.categoryId != null) {
    params.set("categoryId", String(input.categoryId));
  }
  if (input.pageCount != null && input.pageCount !== 8) {
    params.set("pageCount", String(input.pageCount));
  }

  const qs = params.toString();
  return qs ? `/panel/shop?${qs}` : "/panel/shop";
}

const CategoriesBar = ({
  categories,
  search = "",
  categoryId = null,
  pageCount = 8,
  className = "",
}: CategoriesBarProps) => {
  const chipClass = (isActive: boolean) =>
    `shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-brand text-white"
        : "border border-border bg-white text-foreground hover:bg-surface"
    }`;

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Link
          href={buildHref({ search, categoryId: null, pageCount })}
          className={chipClass(categoryId == null)}
        >
          همه
        </Link>

        {categories.map((category) => {
          const isActive = categoryId === category.Id;

          return (
            <Link
              key={category.Id}
              href={buildHref({
                search,
                categoryId: category.Id,
                pageCount,
              })}
              className={chipClass(isActive)}
            >
              {category.Name}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CategoriesBar;
