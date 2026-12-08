"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ScanBarcode } from "lucide-react";
import type { GetProductServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductServiceOutputDTO";
import { GetProductService } from "@/Application/Products/Services/GetProductService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import {
  formatMoneyFa,
  getProductUnitLabel,
} from "@/Domain/Contents/ProductContent";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ImageHandler from "@/Presentation/components/ImageHandler";
import { BarcodePreviewModal } from "./BarcodePreviewModal";

type ProductDetailsPageProps = {
  productId: number;
};

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="grid grid-cols-[8.5rem_1fr] gap-3 border-b border-border/70 py-2.5 last:border-b-0 sm:grid-cols-[10rem_1fr]">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-sm font-medium text-foreground">
        {toPersianDigits(value)}
      </dd>
    </div>
  );
}

export function ProductDetailsPage({ productId }: ProductDetailsPageProps) {
  const [product, setProduct] = useState<GetProductServiceOutputDTO | null>(
    null,
  );
  const [selectedImageFileId, setSelectedImageFileId] = useState<number | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBarcodeModalOpen, setIsBarcodeModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadProduct = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await new GetProductService(new HttpClient()).GetById(
          productId,
        );

        if (cancelled) {
          return;
        }

        setProduct(result);
        const mainImage =
          result.Images.find((item) => item.IsMain) ?? result.Images[0] ?? null;
        setSelectedImageFileId(mainImage?.FileId ?? null);
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setProduct(null);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری جزئیات کالا ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadProduct();

    return () => {
      cancelled = true;
    };
  }, [productId]);

  const categoryTags = useMemo(() => {
    if (!product) {
      return [];
    }

    return product.Categories.map((category) => {
      const parts = [
        category.Name,
        category.SubCategory?.Name,
        category.SubCategoryType?.Name,
      ].filter(Boolean);
      return parts.join("/");
    }).filter(Boolean);
  }, [product]);

  const modelLabel =
    product?.Categories.map((category) => category.SubCategoryType?.Name)
      .filter(Boolean)
      .join("، ") || "—";
  const peopleGroupsLabel =
    product?.PeopleGroups.map((item) => item.Name).filter(Boolean).join("، ") ||
    "—";

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
        در حال بارگذاری جزئیات کالا...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="space-y-4">
        <Link
          href="/panel/products"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowRight className="size-4" aria-hidden strokeWidth={1.8} />
          بازگشت به لیست کالاها
        </Link>
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error ?? "کالا یافت نشد."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            href="/panel/products"
            className="inline-flex w-fit items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowRight className="size-4" aria-hidden strokeWidth={1.8} />
            بازگشت به لیست کالاها
          </Link>
          <h1 className="mt-2 text-lg font-bold text-foreground sm:text-xl">
            جزئیات کالا
          </h1>
        </div>

        {product.BarcodeFileId ? (
          <button
            type="button"
            onClick={() => setIsBarcodeModalOpen(true)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
          >
            <ScanBarcode className="size-4" aria-hidden strokeWidth={1.8} />
            پیش‌نمایش بارکد
          </button>
        ) : null}
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)]">
          <div className="order-2 space-y-4 p-4 sm:p-5 lg:order-1">
            {categoryTags.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {categoryTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand"
                  >
                    {toPersianDigits(tag)}
                  </span>
                ))}
              </div>
            ) : null}

            <div>
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                {toPersianDigits(product.ProductName || "—")}
              </h2>
              {product.ProductDescription ? (
                <p className="mt-2 text-sm leading-7 text-muted">
                  {toPersianDigits(product.ProductDescription)}
                </p>
              ) : null}
            </div>

            <dl>
              <DetailRow label="گروه استفاده‌کننده" value={peopleGroupsLabel} />
              <DetailRow
                label="واحد کالا"
                value={getProductUnitLabel(product.ProductUnit)}
              />
              <DetailRow label="مدل" value={modelLabel} />
              <DetailRow
                label="جنس"
                value={product.Material?.Name || "—"}
              />
              <DetailRow
                label="تعرفه خدمات"
                value={product.ServiceCostCategory?.Name || "—"}
              />
              <DetailRow
                label="قیمت ما"
                value={
                  product.OurPrice != null
                    ? `${formatMoneyFa(product.OurPrice)} تومان`
                    : "—"
                }
              />
              <DetailRow
                label="قیمت واقعی"
                value={
                  product.RealPrice != null
                    ? `${formatMoneyFa(product.RealPrice)} تومان`
                    : "—"
                }
              />
            </dl>

            {product.PeopleGroups.length > 0 ? (
              <div className="rounded-xl border border-border bg-surface/60 p-3">
                <h3 className="text-sm font-bold text-foreground">
                  هزینه خدمات به ازای گروه
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {product.PeopleGroups.map((group) => (
                    <li
                      key={group.Id}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="text-muted">
                        {toPersianDigits(group.Name)}
                      </span>
                      <span className="font-medium text-foreground">
                        {toPersianDigits(group.Cost)} تومان
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.BarcodeFileId ? (
              <div className="rounded-xl border border-border p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-foreground">بارکد کالا</h3>
                  <button
                    type="button"
                    onClick={() => setIsBarcodeModalOpen(true)}
                    className="cursor-pointer text-xs font-medium text-brand transition-colors hover:text-brand-dark"
                  >
                    بزرگ‌نمایی
                  </button>
                </div>
                <div className="flex justify-center rounded-lg bg-surface p-3">
                  <ImageHandler
                    fileId={product.BarcodeFileId}
                    alt={`بارکد ${product.ProductName}`}
                    width={260}
                    height={90}
                    className="h-auto max-h-24 w-full max-w-xs object-contain"
                    unoptimized
                  />
                </div>
              </div>
            ) : null}
          </div>

          <div className="order-1 border-b border-border bg-surface/40 p-4 sm:p-5 lg:order-2 lg:border-b-0 lg:border-r">
            <div className="overflow-hidden rounded-2xl border border-border bg-white">
              <div className="relative flex aspect-square items-center justify-center bg-white p-4">
                {selectedImageFileId ? (
                  <ImageHandler
                    fileId={selectedImageFileId}
                    alt={product.ProductName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-contain p-4"
                    unoptimized
                  />
                ) : (
                  <span className="text-sm text-muted">تصویری ثبت نشده است</span>
                )}
              </div>
            </div>

            {product.Images.length > 1 ? (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {product.Images.map((image) => {
                  const isActive = image.FileId === selectedImageFileId;

                  return (
                    <button
                      key={image.Id}
                      type="button"
                      onClick={() => setSelectedImageFileId(image.FileId)}
                      className={`overflow-hidden rounded-xl border bg-white p-1 transition-colors ${
                        isActive
                          ? "border-brand ring-1 ring-brand"
                          : "border-border hover:border-brand/50"
                      }`}
                      aria-label="انتخاب تصویر کالا"
                    >
                      <ImageHandler
                        fileId={image.FileId}
                        alt={product.ProductName}
                        width={72}
                        height={72}
                        className="aspect-square w-full object-cover"
                        unoptimized
                      />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <BarcodePreviewModal
        isOpen={isBarcodeModalOpen}
        barcodeFileId={product.BarcodeFileId}
        productName={product.ProductName}
        onClose={() => setIsBarcodeModalOpen(false)}
      />
    </div>
  );
}
