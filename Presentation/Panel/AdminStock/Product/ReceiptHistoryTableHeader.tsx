const ReceiptHistoryTableHeader = () => {
  return (
    <div className="panel-table-header w-full gap-1">
      <div className="panel-table-col w-[21.6rem] shrink-0 overflow-hidden truncate">
        کد رسید
      </div>
      <div className="panel-table-col w-44 shrink-0 overflow-hidden truncate !text-start">
        تأمین‌کننده
      </div>
      <div className="panel-table-col w-28 shrink-0">تاریخ</div>
      <div className="panel-table-col w-24 shrink-0">رنگ</div>
      <div className="panel-table-col w-20 shrink-0">سایز</div>
      <div className="panel-table-col w-20 shrink-0">تعداد</div>
      <div className="panel-table-col w-20 shrink-0">واحد</div>
    </div>
  );
};

export default ReceiptHistoryTableHeader;
