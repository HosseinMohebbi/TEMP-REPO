const ListHeader = () => {
  return (
    <div className="panel-table-header">
      <div className="panel-table-col w-32">شماره سفارش</div>
      <div className="panel-table-col w-32">تاریخ سفارش</div>
      <div className="panel-table-col w-32">تعداد سفارش</div>
      <div className="panel-table-col w-32">واحد</div>
      <div className="panel-table-col w-32">تعداد اقلام سفارش</div>
      <div className="panel-table-col w-32">مبلغ پرداختی</div>
      <div className="panel-table-col w-32">وضعیت</div>
      <div className="panel-table-col w-32">نام تحویل گیرنده</div>
    </div>
  );
};

export default ListHeader;
