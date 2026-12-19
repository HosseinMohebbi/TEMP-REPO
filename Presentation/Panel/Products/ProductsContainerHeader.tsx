const ProductsContainerHeader = () => {
  return (
    <div className="hidden w-full grid-cols-[minmax(0,1.8fr)_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.7fr)_minmax(0,0.95fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.15fr)] items-center bg-[#f2f7f4] py-2 text-xs font-bold text-brand lg:grid">
      <div className="min-w-0 break-words px-2 text-start">نام کالا</div>
      <div className="min-w-0 break-words px-2 text-center">کد کالا</div>
      <div className="min-w-0 break-words px-2 text-center">دسته اصلی</div>
      <div className="min-w-0 break-words px-2 text-center">زیرگروه</div>
      <div className="min-w-0 break-words px-2 text-center">گروه استفاده کننده</div>
      <div className="min-w-0 break-words px-2 text-center">واحد</div>
      <div className="min-w-0 break-words px-2 text-center">برند</div>
      <div className="min-w-0 break-words px-2 text-center">مدل</div>
      <div className="min-w-0 break-words px-2 text-center">وضعیت انتشار</div>
      <div className="min-w-0 break-words px-2 text-center">عملیات</div>
    </div>
  );
};

export default ProductsContainerHeader;
