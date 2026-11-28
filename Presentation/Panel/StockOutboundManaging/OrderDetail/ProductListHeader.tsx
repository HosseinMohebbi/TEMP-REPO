const ProductListHeader = () => {
  return (
    <div className="panel-table-header">
      <div className="panel-table-col w-16">ردیف</div>
      <div className="panel-table-col w-44 text-start">نام کالا</div>
      <div className="panel-table-col w-28">کد کالا</div>
      <div className="panel-table-col w-20">تعداد</div>
      <div className="panel-table-col w-20">واحد</div>
      <div className="panel-table-col w-24">رنگ</div>
      <div className="panel-table-col w-28">سایز</div>
      <div className="panel-table-col w-48">مشخصات فنی</div>
      <div className="panel-table-col w-32">نام انبار</div>
      <div className="panel-table-col w-28">موقعیت انبارش</div>
    </div>
  );
};

export default ProductListHeader;
