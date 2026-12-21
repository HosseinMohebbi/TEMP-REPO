import { Users } from "lucide-react";
import type { GetCartReviewNeedyPeopleRowServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import StepTitleBox from "@/Presentation/Panel/createnewproduct/StepTitleBox";
import NeedyPeopleBankButton from "@/Presentation/Panel/Cart/Review/NeedyPeopleBankButton";
import NeedyPeopleTable from "@/Presentation/Panel/Cart/Review/NeedyPeopleTable";

type Props = {
  rows: GetCartReviewNeedyPeopleRowServiceOutputDTO[];
  className?: string;
};

const NeedyPeopleSection = ({ rows, className = "" }: Props) => {
  return (
    <section
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <StepTitleBox
          title="دریافت کنندگان"
          description="برای هر واحد تحویل، یک فرد نیازمند انتخاب کنید."
          icon={<Users className="size-5" />}
        />
        <NeedyPeopleBankButton />
      </div>

      <NeedyPeopleTable rows={rows} />
    </section>
  );
};

export default NeedyPeopleSection;
