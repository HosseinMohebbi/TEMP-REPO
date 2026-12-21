import Link from "next/link";

const ProductPageHeader = () => {
  return (
    <div className="flex w-full flex-col gap-3">
      <Link
        href="/panel/shop"
        className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
      >
        بازگشت به فروشگاه
      </Link>
    </div>
  );
};

export default ProductPageHeader;
