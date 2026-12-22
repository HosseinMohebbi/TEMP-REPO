const ListHeader = () => {
  return (
    <div className="grid w-full grid-cols-10 items-center bg-[#f2f7f4] py-2 text-xs font-bold text-brand">
      <div className="min-w-0 break-words px-2 text-center">شماره سفارش</div>
      <div className="min-w-0 break-words px-2 text-center">تاریخ سفارش</div>
      <div className="min-w-0 break-words px-2 text-center">تعداد سفارش</div>
      <div className="min-w-0 break-words px-2 text-center">واحد</div>
      <div className="min-w-0 break-words px-2 text-center">تعداد اقلام سفارش</div>
      <div className="min-w-0 break-words px-2 text-center">مبلغ پرداختی</div>
      <div className="min-w-0 break-words px-2 text-center">کد رهگیری مرسوله</div>
      <div className="min-w-0 break-words px-2 text-center">وضعیت</div>
      <div className="min-w-0 break-words px-2 text-center">نام تحویل گیرنده</div>
      <div className="min-w-0 break-words px-2 text-center">عملیات</div>
    </div>
  );
};

export default ListHeader;
