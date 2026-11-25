const StocksContainerHeader = () => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col w-16">ردیف</div>
      <div className="panel-table-col-flex-sm">نام انبار</div>
      <div className="panel-table-col-flex-sm min-w-44">آدرس</div>
      <div className="panel-table-col-flex-sm min-w-48">موقعیت‌های انبارش</div>
      <div className="panel-table-col-flex-sm">انباردار</div>
      <div className="panel-table-col-flex-sm">مدیر انبار</div>
      <div className="panel-table-col-flex-sm min-w-52">عملیات</div>
    </div>
  );
};

export default StocksContainerHeader;
