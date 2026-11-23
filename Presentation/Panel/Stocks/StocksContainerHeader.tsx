const COL = "px-2 text-center whitespace-nowrap";
const FLEX_COL = `${COL} min-w-36 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

const StocksContainerHeader = () => {
  return (
    <div className="flex w-full items-center bg-[#f2f7f4] py-3 text-sm font-bold text-brand">
      <div className={`${FIXED_COL} w-16`}>ردیف</div>
      <div className={FLEX_COL}>نام انبار</div>
      <div className={`${FLEX_COL} min-w-44`}>آدرس</div>
      <div className={`${FLEX_COL} min-w-48`}>موقعیت‌های انبارش</div>
      <div className={FLEX_COL}>انباردار</div>
      <div className={FLEX_COL}>مدیر انبار</div>
      <div className={`${FLEX_COL} min-w-52`}>عملیات</div>
    </div>
  );
};

export default StocksContainerHeader;
