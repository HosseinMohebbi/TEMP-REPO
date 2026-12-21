type ReceiverInfoItemProps = {
  title: string;
  value: string;
};

const ReceiverInfoItem = ({ title, value }: ReceiverInfoItemProps) => {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-border py-3 last:border-b-0">
      <span className="shrink-0 text-sm text-muted">{title}</span>
      <span className="min-w-0 text-end text-sm font-bold text-foreground">
        {value}
      </span>
    </div>
  );
};

export default ReceiverInfoItem;
