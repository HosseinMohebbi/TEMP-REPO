const StoragePositionsTableHeader = () => {
  return (
    <tr className="border-b border-border bg-[#f2f7f4] text-xs font-bold text-brand">
      <th className="min-w-36 px-2 py-2 text-start font-bold">نام انبار</th>
      <th className="min-w-32 px-2 py-2 text-center font-bold">موقعیت انبار</th>
      <th className="min-w-32 px-2 py-2 text-center font-bold">
        تعداد کالای موجود
      </th>
    </tr>
  );
};

export default StoragePositionsTableHeader;
