import type { GetCartReviewNeedyPeopleRowServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import NeedyPeopleTableHeader from "@/Presentation/Panel/Cart/Review/NeedyPeopleTableHeader";
import NeedyPeopleTableItem from "@/Presentation/Panel/Cart/Review/NeedyPeopleTableItem";

export type NeedyPeopleTableProps = {
  rows: GetCartReviewNeedyPeopleRowServiceOutputDTO[];
  emptyMessage?: string;
};

const NeedyPeopleTable = ({
  rows,
  emptyMessage = "ردیفی برای ثبت افراد نیازمند وجود ندارد.",
}: NeedyPeopleTableProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <div className="w-full min-w-max">
        <NeedyPeopleTableHeader />

        {rows.length > 0 ? (
          rows.map((row) => <NeedyPeopleTableItem key={row.RowKey} {...row} />)
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            {emptyMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default NeedyPeopleTable;
