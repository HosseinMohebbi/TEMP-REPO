const WithdrawHistoryHeader = () => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col w-16">#</div>
      <div className="panel-table-col w-28">شماره سفارش</div>
      <div className="panel-table-col-flex-sm min-w-40">محصول</div>
      <div className="panel-table-col-flex-sm min-w-36">قیمت</div>
      <div className="panel-table-col-flex-sm min-w-40">پرداخت از کیف‌پول</div>
      <div className="panel-table-col-flex-sm min-w-40">ثبت‌کننده</div>
    </div>
  );
};

export default WithdrawHistoryHeader;
