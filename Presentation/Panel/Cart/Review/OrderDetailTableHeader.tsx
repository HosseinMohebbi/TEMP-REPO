const OrderDetailTableHeader = () => {
  return (
    <div className="panel-table-header w-full gap-1">
      <div className="panel-table-col-flex min-w-0 !text-start">نام کالا</div>
      <div className="panel-table-col w-32 shrink-0 overflow-hidden truncate !text-start">
        تأمین‌کننده
      </div>
      <div className="panel-table-col w-20 shrink-0">رنگ</div>
      <div className="panel-table-col w-16 shrink-0">سایز</div>
      <div className="panel-table-col w-16 shrink-0">تعداد</div>
    </div>
  );
};

export default OrderDetailTableHeader;
