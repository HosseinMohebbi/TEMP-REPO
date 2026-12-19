export const NeedyPeopleListTableHeader = () => {
  return (
    <div className="panel-table-header w-full gap-0.5">
      <div className="panel-table-col-flex min-w-24 !text-start">نام</div>
      <div className="panel-table-col-flex min-w-28 !text-start">
        نام خانوادگی
      </div>
      <div className="panel-table-col w-28 shrink-0">کد ملی</div>
      <div className="panel-table-col w-16 shrink-0">جنسیت</div>
      <div className="panel-table-col w-28 shrink-0">شماره تماس</div>
      <div className="panel-table-col w-24 shrink-0">استان</div>
      <div className="panel-table-col w-24 shrink-0">شهرستان</div>
      <div className="panel-table-col w-24 shrink-0">عملیات</div>
    </div>
  );
};
