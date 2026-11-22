const COL =
  "shrink-0 px-2 text-center whitespace-nowrap";

const OrdersContainerHeader = () => {
  return (
    <div className="flex items-center bg-[#f2f7f4] py-3 text-sm font-bold text-brand">
      <div className={`${COL} w-44`}>نام کالا</div>
      <div className={`${COL} w-28`}>کد کالا</div>
      <div className={`${COL} w-32`}>تأمین‌کننده</div>
      <div className={`${COL} w-28`}>تعداد درخواست</div>
      <div className={`${COL} w-24`}>واحد</div>
      <div className={`${COL} w-36`}>تعداد قلم درخواستی</div>
      <div className={`${COL} w-36`}>سیاست ارزش‌گذاری</div>
      <div className={`${COL} w-36`}>ارزش کالا</div>
    </div>
  );
};

export default OrdersContainerHeader;
