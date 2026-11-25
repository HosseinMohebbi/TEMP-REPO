const OrdersListHeader = () => {
  return (
    <div className="panel-table-header">
      <div className="panel-table-col w-16">ردیف</div>
      <div className="panel-table-col w-44">نام کالا</div>
      <div className="panel-table-col w-28">کد کالا</div>
      <div className="panel-table-col w-32">تأمین‌کننده</div>
      <div className="panel-table-col w-24">رنگ</div>
      <div className="panel-table-col w-24">سایز</div>
      <div className="panel-table-col w-28">تعداد موردنیاز</div>
      <div className="panel-table-col w-28">تعداد اسکن‌شده</div>
      <div className="panel-table-col w-24">باقی‌مانده</div>
      <div className="panel-table-col w-24">وضعیت</div>
    </div>
  );
};

export default OrdersListHeader;
