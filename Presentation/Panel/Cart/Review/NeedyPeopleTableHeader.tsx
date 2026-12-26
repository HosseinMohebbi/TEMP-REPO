const NeedyPeopleTableHeader = () => {
  return (
    <div className="panel-table-header w-full gap-0.5">
      <div className="panel-table-col w-10 shrink-0">ردیف</div>
      <div className="panel-table-col-flex min-w-32 !text-start">نام کالا</div>
      <div className="panel-table-col w-20 shrink-0">تعداد تحویل</div>
      <div className="panel-table-col w-24 shrink-0">رنگ</div>
      <div className="panel-table-col w-28 shrink-0">سایز</div>
      <div className="panel-table-col w-72 shrink-0">
        نام و نام خانوادگی-کدملی
      </div>
      <div className="panel-table-col w-16 shrink-0">جنسیت</div>
      <div className="panel-table-col w-28 shrink-0">شماره تماس</div>
      <div className="panel-table-col w-28 shrink-0">استان</div>
      <div className="panel-table-col w-28 shrink-0">شهرستان</div>
    </div>
  );
};

export default NeedyPeopleTableHeader;
