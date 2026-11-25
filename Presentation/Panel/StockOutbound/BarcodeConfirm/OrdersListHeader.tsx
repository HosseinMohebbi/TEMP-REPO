const COL = "shrink-0 px-2 text-center whitespace-nowrap";

const OrdersListHeader = () => {
  return (
    <div className="flex items-center bg-[#f2f7f4] py-3 text-sm font-bold text-brand">
      <div className={`${COL} w-16`}>ردیف</div>
      <div className={`${COL} w-44`}>نام کالا</div>
      <div className={`${COL} w-28`}>کد کالا</div>
      <div className={`${COL} w-32`}>تأمین‌کننده</div>
      <div className={`${COL} w-24`}>رنگ</div>
      <div className={`${COL} w-24`}>سایز</div>
      <div className={`${COL} w-28`}>تعداد موردنیاز</div>
      <div className={`${COL} w-28`}>تعداد اسکن‌شده</div>
      <div className={`${COL} w-24`}>باقی‌مانده</div>
      <div className={`${COL} w-24`}>وضعیت</div>
    </div>
  );
};

export default OrdersListHeader;
