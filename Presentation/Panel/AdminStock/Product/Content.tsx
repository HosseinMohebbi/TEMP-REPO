import Product from "@/Presentation/Panel/AdminStock/Product/Product";

type ContentProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string; storagePage?: string }>;
};

const Content = async ({ params, searchParams }: ContentProps) => {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const productId = Number(id);
  const receiptPage = Math.max(1, Number(query.page) || 1);
  const storagePage = Math.max(1, Number(query.storagePage) || 1);

  if (!Number.isFinite(productId) || productId <= 0) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-red-700 shadow-sm">
        شناسه کالا نامعتبر است.
      </div>
    );
  }

  return (
    <Product
      productId={productId}
      receiptPage={receiptPage}
      storagePage={storagePage}
    />
  );
};

export default Content;
