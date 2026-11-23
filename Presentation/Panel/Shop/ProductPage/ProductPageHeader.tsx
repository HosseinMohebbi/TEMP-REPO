import Link from "next/link";

const ProductPageHeader = () => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-lg font-bold text-foreground sm:text-xl">
        مشاهده محصول و انتخاب منبع
      </h1>
      <Link
        href="/panel/shop"
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
      >
        بازگشت به فروشگاه
      </Link>
    </div>
  );
};

export default ProductPageHeader;
