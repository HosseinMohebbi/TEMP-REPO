const UsersContainerHeader = () => {
  return (
    <div className="panel-table-header hidden w-full lg:flex">
      <div className="panel-table-col-flex">نام</div>
      <div className="panel-table-col-flex">نام خانوادگی</div>
      <div className="panel-table-col w-36">کد ملی</div>
      <div className="panel-table-col w-36">شماره تماس</div>
      <div className="panel-table-col-flex">نام کاربری</div>
      <div className="panel-table-col w-36">وضعیت</div>
      <div className="panel-table-col-flex min-w-64">عملیات</div>
    </div>
  );
};

export default UsersContainerHeader;
