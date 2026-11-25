const ProductApprovalsContainerHeader = () => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col-flex-sm min-w-52 !text-start">نام کالا</div>
      <div className="panel-table-col w-32">کد کالا</div>
      <div className="panel-table-col-flex-sm">دسته اصلی</div>
      <div className="panel-table-col-flex-sm">زیرگروه</div>
      <div className="panel-table-col-flex-sm min-w-40">گروه استفاده کننده</div>
      <div className="panel-table-col w-28">واحد</div>
      <div className="panel-table-col-flex-sm">برند</div>
      <div className="panel-table-col-flex-sm">مدل</div>
      <div className="panel-table-col w-36">وضعیت</div>
      <div className="panel-table-col-flex-sm min-w-48">عملیات</div>
    </div>
  );
};

export default ProductApprovalsContainerHeader;
