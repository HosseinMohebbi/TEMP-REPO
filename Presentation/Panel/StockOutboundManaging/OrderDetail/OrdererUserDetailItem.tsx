type OrdererUserDetailItemProps = {
  title: string;
  value: string;
};

const OrdererUserDetailItem = ({ title, value }: OrdererUserDetailItemProps) => {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="shrink-0 text-sm text-muted">{title}</span>
      <span className="min-w-0 text-end text-sm font-bold text-foreground sm:text-base">
        {value}
      </span>
    </div>
  );
};

export default OrdererUserDetailItem;
