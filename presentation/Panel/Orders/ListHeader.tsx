const ListHeader = () => {
  return (
    <div className="flex items-center bg-[#f2f7f4] py-3 text-sm font-bold text-brand">
      <div className="w-32 shrink-0 text-center">شماره سفارش</div>
      <div className="w-32 shrink-0 text-center">تاریخ سفارش</div>
      <div className="w-32 shrink-0 text-center">تعداد سفارش</div>
      <div className="w-32 shrink-0 text-center">واحد</div>
      <div className="w-32 shrink-0 text-center">تعداد اقلام سفارش</div>
      <div className="w-32 shrink-0 text-center">مبلغ پرداختی</div>
      <div className="w-32 shrink-0 text-center">وضعیت</div>
      <div className="w-32 shrink-0 text-center">نام تحویل گیرنده</div>
    </div>
  );
};

export default ListHeader;
