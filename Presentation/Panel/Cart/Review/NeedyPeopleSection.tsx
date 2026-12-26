import { Users } from "lucide-react";
import type { GetCartReviewNeedyPeopleRowServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import StepTitleBox from "@/Presentation/Panel/createnewproduct/StepTitleBox";
import NeedyPeopleBankButton from "@/Presentation/Panel/Cart/Review/NeedyPeopleBankButton";
import NeedyPeopleTable from "@/Presentation/Panel/Cart/Review/NeedyPeopleTable";

type Props = {
  rows: GetCartReviewNeedyPeopleRowServiceOutputDTO[];
  className?: string;
};

const DESCRIPTION =
  "برای هر کالای سفارش‌داده‌شده، فرد دریافت‌کننده آن را مشخص نمایید. در صورتی که قبلا فرد موردنظر را تعریف نکرده‌اید، ابتدا اطلاعات وی را در بانک اطلاعاتی دریافت‌کنندگان ثبت کرده و سپس وی را از فهرست <<نام و نام‌خانوادگی>> انتخاب نمایید.";

const NeedyPeopleSection = ({ rows, className = "" }: Props) => {
  return (
    <section
      className={`w-full rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <StepTitleBox
          title="دریافت کنندگان"
          icon={<Users className="size-5" />}
        />
        <NeedyPeopleBankButton />
      </div>

      <p className="mb-4 rounded-xl border border-red-200 bg-red-100 px-3 py-2.5 text-sm leading-7 text-red-800">
        {DESCRIPTION}
      </p>

      <NeedyPeopleTable rows={rows} />
    </section>
  );
};

export default NeedyPeopleSection;
