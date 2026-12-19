import ProductContainer from "./ProductContainer";
import ProductOrderPanel, {
  type ProductOrderPanelSearchParams,
} from "./ProductOrderPanel";
import ProductPageHeader from "./ProductPageHeader";

export type ProductPageContentProps = {
  productId: number;
  searchParams: ProductOrderPanelSearchParams;
};

const ProductPageContent = ({
  productId,
  searchParams,
}: ProductPageContentProps) => {
  return (
    <div className="space-y-5">
      <ProductPageHeader />
      <ProductOrderPanel productId={productId} searchParams={searchParams}>
        <ProductContainer productId={productId} />
      </ProductOrderPanel>
    </div>
  );
};

export default ProductPageContent;
