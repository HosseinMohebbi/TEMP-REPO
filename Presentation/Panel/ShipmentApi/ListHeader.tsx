const GRID_CLASS =
  "grid w-full grid-cols-[minmax(3.5rem,0.65fr)_minmax(4.5rem,0.9fr)_minmax(5rem,0.9fr)_minmax(3.5rem,0.7fr)_minmax(3.5rem,0.7fr)_minmax(5.5rem,1.2fr)_minmax(6.25rem,1.15fr)_minmax(6.75rem,1.2fr)] items-center";

const ListHeader = () => {
  return (
    <div
      className={`${GRID_CLASS} bg-[#f2f7f4] py-2 text-xs font-bold text-brand`}
    >
      <div className="min-w-0 break-words px-2 text-center">شماره سفارش</div>
      <div className="min-w-0 break-words px-2 text-center">درخواست کننده</div>
      <div className="min-w-0 break-words px-2 text-center">
        موبایل تحویل گیرنده
      </div>
      <div className="min-w-0 break-words px-2 text-center">استان</div>
      <div className="min-w-0 break-words px-2 text-center">شهرستان</div>
      <div className="min-w-0 break-words px-2 text-center">
        آدرس تحویل گیرنده
      </div>
      <div className="min-w-0 break-words px-2 text-center">بارنامه</div>
      <div className="min-w-0 break-words px-2 text-center">
        حواله خروج از انبار
      </div>
    </div>
  );
};

export { GRID_CLASS };
export default ListHeader;
