import ProductContainer from "./ProductContainer";
import ProductOrderPanel, {
  type ProductOrderPanelSearchParams,
} from "./ProductOrderPanel";

export type ProductPageContentProps = {
  productId: number;
  searchParams: ProductOrderPanelSearchParams;
};

const ProductPageContent = ({
  productId,
  searchParams,
}: ProductPageContentProps) => {
  return (
    <ProductOrderPanel productId={productId} searchParams={searchParams}>
      <ProductContainer productId={productId} />
    </ProductOrderPanel>
  );
};

export default ProductPageContent;
