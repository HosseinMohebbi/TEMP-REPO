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
      <table className="min-w-max w-full border-collapse text-sm text-foreground">
        <thead>
          <ListHeader />
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item) => <ListItems key={item.id} {...item} />)
          ) : (
            <tr>
              <td
                colSpan={8}
                className="px-4 py-8 text-center text-sm text-muted"
              >
                کالایی یافت نشد.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListContainer;
