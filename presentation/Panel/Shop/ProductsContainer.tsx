import type { GetAllProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetAllProductsServiceOutputDTO";
import { getProductUnitBadgeLabel } from "@/Domain/Contents/ProductContent";
import ProductCard from "./ProductCard";

export type ProductsContainerProps = {
  products: GetAllProductsItemServiceOutputDTO[];
  className?: string;
};

const ProductsContainer = ({
  products,
  className = "",
}: ProductsContainerProps) => {
  if (products.length === 0) {
    return (
      <div
        className={`rounded-2xl border border-border bg-white px-4 py-16 text-center text-muted shadow-sm ${className}`}
      >
        کالایی برای نمایش یافت نشد.
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 ${className}`}
    >
      {products.map((product) => (
        <ProductCard
          key={product.Id}
          productId={product.Id}
          title={product.ProductName}
          category={product.MainCategory?.Name}
          subCategory={product.SubCategory?.Name}
          availableCount={product.AvailableCount}
          ourPrice={product.OurPrice}
          realPrice={product.RealPrice}
          unitLabel={getProductUnitBadgeLabel(product.ProductUnit)}
          imageFileId={product.MainImageFileId}
        />
      ))}
    </div>
  );
};

export default ProductsContainer;
