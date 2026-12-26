const ServiceTariffsContainerHeader = () => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col w-16">ردیف</div>
      <div className="panel-table-col-flex">نام تعرفه</div>
      <div className="panel-table-col-flex min-w-48">هزینه خدمات به ازای هر قلم</div>
      <div className="panel-table-col w-40">سوابق</div>
      <div className="panel-table-col w-40">وضعیت</div>
      <div className="panel-table-col-flex min-w-52">عملیات</div>
    </div>
  );
};

export default ServiceTariffsContainerHeader;
