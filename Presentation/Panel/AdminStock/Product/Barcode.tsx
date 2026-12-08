import ImageHandler from "@/Presentation/components/ImageHandler";

type Props = {
  productCode: string;
  barcodeFileId: number | null;
};

const Barcode = ({ productCode, barcodeFileId }: Props) => {
  const code = productCode.trim();
  const hasBarcodeImage = barcodeFileId != null && barcodeFileId > 0;

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-[#f7f8fa] p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
        بارکد کالا
      </h2>

      <div className="rounded-2xl border border-border bg-white px-4 py-6 text-center sm:px-8 sm:py-8">
        {hasBarcodeImage ? (
          <ImageHandler
            fileId={barcodeFileId}
            alt={code ? `بارکد ${code}` : "بارکد کالا"}
            width={360}
            height={100}
            className="mx-auto h-auto max-h-24 w-full max-w-md object-contain"
            unoptimized
          />
        ) : (
          <p className="py-6 text-sm text-muted">تصویر بارکد موجود نیست.</p>
        )}

        {code ? (
          <p className="mt-4 text-sm font-semibold tracking-[0.18em] text-foreground sm:text-base">
            {code}
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default Barcode;
