const StoragePositionsTableHeader = () => {
  return (
    <tr className="border-b border-border bg-[#f2f7f4] text-sm font-bold text-brand">
      <th className="min-w-44 px-3 py-3 text-start font-bold">نام انبار</th>
      <th className="min-w-36 px-3 py-3 text-center font-bold">موقعیت انبار</th>
      <th className="min-w-36 px-3 py-3 text-center font-bold">
        تعداد کالای موجود
      </th>
    </tr>
  );
};

export default StoragePositionsTableHeader;
