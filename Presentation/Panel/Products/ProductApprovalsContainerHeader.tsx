const COL = "px-2 text-center whitespace-nowrap";
const FLEX_COL = `${COL} min-w-36 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

const ProductApprovalsContainerHeader = () => {
  return (
    <div className="flex w-full items-center bg-[#f2f7f4] py-3 text-sm font-bold text-brand">
      <div className={`${FLEX_COL} min-w-52 !text-start`}>نام کالا</div>
      <div className={`${FIXED_COL} w-32`}>کد کالا</div>
      <div className={FLEX_COL}>دسته اصلی</div>
      <div className={FLEX_COL}>زیرگروه</div>
      <div className={`${FLEX_COL} min-w-40`}>گروه استفاده کننده</div>
      <div className={`${FIXED_COL} w-28`}>واحد</div>
      <div className={FLEX_COL}>برند</div>
      <div className={FLEX_COL}>مدل</div>
      <div className={`${FIXED_COL} w-36`}>وضعیت</div>
      <div className={`${FLEX_COL} min-w-48`}>عملیات</div>
    </div>
  );
};

export default ProductApprovalsContainerHeader;
