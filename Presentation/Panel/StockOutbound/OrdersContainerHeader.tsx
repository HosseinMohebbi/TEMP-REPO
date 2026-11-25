const OrdersContainerHeader = () => {
  return (
    <div className="panel-table-header">
      <div className="panel-table-col w-44">نام کالا</div>
      <div className="panel-table-col w-28">کد کالا</div>
      <div className="panel-table-col w-32">تأمین‌کننده</div>
      <div className="panel-table-col w-28">تعداد درخواست</div>
      <div className="panel-table-col w-24">واحد</div>
      <div className="panel-table-col w-36">تعداد قلم درخواستی</div>
      <div className="panel-table-col w-36">سیاست ارزش‌گذاری</div>
      <div className="panel-table-col w-36">ارزش کالا</div>
    </div>
  );
};

export default OrdersContainerHeader;
