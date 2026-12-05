const ListHeader = () => {
  return (
    <div className="panel-table-header">
      <div className="panel-table-col-flex-sm min-w-52 !text-start">نام کالا</div>
      <div className="panel-table-col w-28">کد کالا</div>
      <div className="panel-table-col-flex-sm min-w-36">نام انبار</div>
      <div className="panel-table-col w-32">موجودی فعلی</div>
      <div className="panel-table-col w-36">موجودی قابل سفارش</div>
      <div className="panel-table-col-flex-sm min-w-44">موقعیت‌های انبارش</div>
      <div className="panel-table-col w-28">عملیات</div>
    </div>
  );
};

export default ListHeader;
