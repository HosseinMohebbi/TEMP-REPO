const OrdersContainerHeader = () => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col-flex min-w-40 !text-start">نام کالا</div>
      <div className="panel-table-col-flex-sm min-w-28">کد کالا</div>
      <div className="panel-table-col-flex min-w-32">تأمین‌کننده</div>
      <div className="panel-table-col-flex-sm min-w-28">تعداد درخواست</div>
      <div className="panel-table-col-flex-sm min-w-20">واحد</div>
      <div className="panel-table-col-flex-sm min-w-24">رنگ</div>
      <div className="panel-table-col-flex-sm min-w-24">سایز</div>
    </div>
  );
};

export default OrdersContainerHeader;
