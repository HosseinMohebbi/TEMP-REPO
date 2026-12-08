const ListHeader = () => {
  return (
    <tr className="border-b border-border bg-surface text-xs font-bold text-muted">
      <th className="min-w-52 px-3 py-3 text-start font-bold">نام کالا</th>
      <th className="w-28 px-3 py-3 text-center font-bold">کد کالا</th>
      <th className="w-28 px-3 py-3 text-center font-bold">موجودی کل</th>
      <th className="min-w-36 px-3 py-3 text-start font-bold">نام انبار</th>
      <th className="w-28 px-3 py-3 text-center font-bold">موجودی انبار</th>
      <th className="min-w-40 px-3 py-3 text-start font-bold">موقعیت انبارش</th>
      <th className="w-28 px-3 py-3 text-center font-bold">موجودی موقعیت</th>
      <th className="w-28 px-3 py-3 text-center font-bold">عملیات</th>
    </tr>
  );
};

export default ListHeader;
