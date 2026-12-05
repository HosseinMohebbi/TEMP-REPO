import ListHeader from "@/Presentation/Panel/AdminStock/ListHeader";
import ListItems, {
  type ListItemsProps,
} from "@/Presentation/Panel/AdminStock/ListItems";

type ListContainerProps = {
  items: ListItemsProps[];
};

const ListContainer = ({ items }: ListContainerProps) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white">
      <div className="min-w-max">
        <ListHeader />
        {items.length > 0 ? (
          items.map((item) => <ListItems key={item.id} {...item} />)
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            کالایی یافت نشد.
          </p>
        )}
      </div>
    </div>
  );
};

export default ListContainer;
