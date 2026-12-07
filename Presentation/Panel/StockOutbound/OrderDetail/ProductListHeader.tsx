const ProductListHeader = () => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col-flex-sm min-w-44 !text-start">نام کالا</div>
      <div className="panel-table-col w-28">کد کالا</div>
      <div className="panel-table-col-flex-sm min-w-32">تأمین‌کننده</div>
      <div className="panel-table-col w-28">تعداد درخواست</div>
      <div className="panel-table-col w-24">واحد</div>
      <div className="panel-table-col w-24">رنگ</div>
      <div className="panel-table-col w-24">سایز</div>
      <div className="panel-table-col-flex-sm min-w-48">مشخصات فنی</div>
    </div>
  );
};

export default ProductListHeader;
