const UsersContainerHeader = () => {
  return (
    <div className="hidden w-full grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.45fr)] items-center bg-[#f2f7f4] py-2 text-xs font-bold text-brand lg:grid">
      <div className="min-w-0 break-words px-2 text-center">نام</div>
      <div className="min-w-0 break-words px-2 text-center">نام خانوادگی</div>
      <div className="min-w-0 break-words px-2 text-center">کد ملی</div>
      <div className="min-w-0 break-words px-2 text-center">شماره تماس</div>
      <div className="min-w-0 break-words px-2 text-center">نام کاربری</div>
      <div className="min-w-0 break-words px-2 text-center">وضعیت</div>
      <div className="min-w-0 break-words px-2 text-center">عملیات</div>
    </div>
  );
};

export default UsersContainerHeader;
