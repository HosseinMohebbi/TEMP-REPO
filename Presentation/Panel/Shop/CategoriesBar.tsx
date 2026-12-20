import Link from "next/link";
import type { ProductMainCategoryItemDTO } from "@/Application/Products/Services/ProductMainCategoriesService";
import { buildShopHref } from "./shopQuery";

export type CategoriesBarProps = {
  categories: ProductMainCategoryItemDTO[];
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  availableOnly?: boolean;
  className?: string;
};

const CategoriesBar = ({
  categories,
  search = "",
  categoryId = null,
  pageCount = 8,
  availableOnly = false,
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
          href={buildShopHref({
            search,
            categoryId: null,
            pageCount,
            availableOnly,
          })}
          className={chipClass(categoryId == null)}
        >
          همه
        </Link>

        {categories.map((category) => {
          const isActive = categoryId === category.Id;

          return (
            <Link
              key={category.Id}
              href={buildShopHref({
                search,
                categoryId: category.Id,
                pageCount,
                availableOnly,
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
