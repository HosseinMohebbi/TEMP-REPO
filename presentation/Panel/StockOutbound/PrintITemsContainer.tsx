import PrintITem, {
  type PrintITemProps,
} from "@/presentation/Panel/StockOutbound/PrintITem";
import PrintITemHeader from "@/presentation/Panel/StockOutbound/PrintITemHeader";

export type PrintITemsContainerProps = {
  items: Omit<PrintITemProps, "rowIndex">[];
  emptyMessage?: string;
};

const PrintITemsContainer = ({
  items,
  emptyMessage = "قلمی برای نمایش یافت نشد.",
}: PrintITemsContainerProps) => {
  return (
    <div className="print-table-shell w-full overflow-x-auto rounded-xl border border-border print:overflow-visible print:rounded-none">
      <div className="w-full min-w-[920px] print:min-w-0">
        <PrintITemHeader />

        {items.length > 0 ? (
          items.map((item, index) => (
            <PrintITem
              key={`${item.productCode}-${item.productName}-${index}`}
              rowIndex={index + 1}
              {...item}
            />
          ))
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            {emptyMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default PrintITemsContainer;
