const DepositHistoryHeader = () => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col w-16">#</div>
      <div className="panel-table-col-flex-sm min-w-40">تأمین‌کننده</div>
      <div className="panel-table-col-flex-sm min-w-36">مبلغ</div>
      <div className="panel-table-col-flex-sm min-w-36">تاریخ واریز</div>
      <div className="panel-table-col w-28">وضعیت</div>
    </div>
  );
};

export default DepositHistoryHeader;
