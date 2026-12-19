const NeedyPeopleTableHeader = () => {
  return (
    <div className="panel-table-header w-full gap-0.5">
      <div className="panel-table-col w-10 shrink-0">ردیف</div>
      <div className="panel-table-col-flex min-w-36 !text-start">نام کالا</div>
      <div className="panel-table-col w-20 shrink-0">تعداد تحویل</div>
      <div className="panel-table-col w-24 shrink-0">رنگ</div>
      <div className="panel-table-col w-28 shrink-0">سایز</div>
      <div className="panel-table-col w-48 shrink-0">نام و نام خانوادگی</div>
      <div className="panel-table-col w-24 shrink-0">کد ملی</div>
      <div className="panel-table-col w-16 shrink-0">جنسیت</div>
      <div className="panel-table-col w-28 shrink-0">شماره تماس</div>
      <div className="panel-table-col w-20 shrink-0">استان</div>
      <div className="panel-table-col w-20 shrink-0">شهرستان</div>
    </div>
  );
};

export default NeedyPeopleTableHeader;
