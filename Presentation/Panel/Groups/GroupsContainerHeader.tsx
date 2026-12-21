const GroupsContainerHeader = () => {
  return (
    <div className="panel-table-header w-full min-w-max">
      <div className="panel-table-col w-40">نام گروه</div>
      <div className="panel-table-col w-24">شناسه گروه</div>
      <div className="panel-table-col w-40">نام مسئول گروه</div>
      <div className="panel-table-col w-32">موبایل مسئول</div>
      <div className="panel-table-col w-32">شماره مسئول</div>
      <div className="panel-table-col w-36">تأمین‌کننده‌ها</div>
      <div className="panel-table-col w-32">استان</div>
      <div className="panel-table-col w-28">شهرستان</div>
      <div className="panel-table-col w-36">وضعیت</div>
      <div className="panel-table-col-flex-sm min-w-64">عملیات</div>
    </div>
  );
};

export default GroupsContainerHeader;
