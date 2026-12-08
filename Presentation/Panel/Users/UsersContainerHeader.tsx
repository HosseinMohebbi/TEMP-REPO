const UsersContainerHeader = () => {
  return (
    <div className="panel-table-header hidden w-full lg:flex">
      <div className="panel-table-col-flex min-w-28">نام</div>
      <div className="panel-table-col-flex min-w-32">نام خانوادگی</div>
      <div className="panel-table-col-flex-sm min-w-32">کد ملی</div>
      <div className="panel-table-col-flex-sm min-w-32">شماره تماس</div>
      <div className="panel-table-col-flex min-w-32">نام کاربری</div>
      <div className="panel-table-col-flex-sm min-w-28">وضعیت</div>
      <div className="panel-table-col-flex min-w-52">عملیات</div>
    </div>
  );
};

export default UsersContainerHeader;
