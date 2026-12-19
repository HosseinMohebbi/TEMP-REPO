const GroupsContainerHeader = () => {
  return (
    <div className="panel-table-header w-full min-w-max">
      <div className="panel-table-col-flex-sm">نام گروه</div>
      <div className="panel-table-col w-32">شناسه گروه</div>
      <div className="panel-table-col-flex-sm">نام مسئول گروه</div>
      <div className="panel-table-col w-36">موبایل مسئول</div>
      <div className="panel-table-col w-36">شماره مسئول</div>
      <div className="panel-table-col-flex-sm min-w-44">تأمین‌کننده‌ها</div>
      <div className="panel-table-col w-40">استان</div>
      <div className="panel-table-col w-36">شهرستان</div>
      <div className="panel-table-col w-36">وضعیت</div>
      <div className="panel-table-col-flex-sm min-w-80">عملیات</div>
    </div>
  );
};

export default GroupsContainerHeader;
