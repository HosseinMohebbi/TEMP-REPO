const COL = "px-2 text-center whitespace-nowrap";
const FLEX_COL = `${COL} min-w-36 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

const GroupsContainerHeader = () => {
  return (
    <div className="flex w-full items-center bg-[#f2f7f4] py-3 text-sm font-bold text-brand">
      <div className={FLEX_COL}>نام گروه</div>
      <div className={`${FIXED_COL} w-32`}>شناسه گروه</div>
      <div className={FLEX_COL}>نام مسئول گروه</div>
      <div className={`${FIXED_COL} w-36`}>موبایل مسئول</div>
      <div className={`${FIXED_COL} w-36`}>شماره مسئول</div>
      <div className={`${FLEX_COL} min-w-44`}>تأمین‌کننده‌ها</div>
      <div className={`${FIXED_COL} w-36`}>وضعیت</div>
      <div className={`${FLEX_COL} min-w-52`}>عملیات</div>
    </div>
  );
};

export default GroupsContainerHeader;
