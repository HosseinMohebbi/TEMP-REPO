const ListHeader = () => {
  return (
    <tr className="border-b border-border bg-surface text-xs font-bold text-muted">
      <th className="min-w-44 px-2 py-2 text-start font-bold">نام کالا</th>
      <th className="w-24 px-2 py-2 text-center font-bold">کد کالا</th>
      <th className="w-24 px-2 py-2 text-center font-bold">موجودی کل</th>
      <th className="min-w-32 px-2 py-2 text-start font-bold">نام انبار</th>
      <th className="w-24 px-2 py-2 text-center font-bold">موجودی انبار</th>
      <th className="min-w-36 px-2 py-2 text-start font-bold">موقعیت انبارش</th>
      <th className="w-24 px-2 py-2 text-center font-bold">موجودی موقعیت</th>
      <th className="w-24 px-2 py-2 text-center font-bold">عملیات</th>
    </tr>
  );
};

export default ListHeader;
