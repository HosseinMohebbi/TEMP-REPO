export type OrderPricingDetailRowProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

const OrderPricingDetailRow = ({
  label,
  value,
  highlight = false,
}: OrderPricingDetailRowProps) => {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-dashed border-border py-2.5 text-sm last:border-b-0">
      <span className="shrink-0 text-muted">{label}</span>
      <span
        className={`min-w-0 text-end font-bold ${
          highlight ? "text-brand" : "text-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
};

export default OrderPricingDetailRow;
