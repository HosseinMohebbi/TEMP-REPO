"use client";

export type ProductsContainerProps = {
  className?: string;
};

/** Cart page owns item enrichment; keep this shell for composition. */
const ProductsContainer = ({ className = "" }: ProductsContainerProps) => {
  return <div className={className} />;
};

export default ProductsContainer;
