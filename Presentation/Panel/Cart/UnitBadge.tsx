"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type UnitBadgeProps = {
  unitCount: number;
};

const UnitBadge = ({ unitCount }: UnitBadgeProps) => {
  const safeUnitCount =
    Number.isFinite(unitCount) && unitCount > 0 ? unitCount : 1;

  return (
    <span className="inline-flex rounded-full border border-[#e8a07a] bg-[#fff4ee] px-3 py-1 text-xs font-bold text-[#c45c2a]">
      {toPersianDigits("1")} عدد = {toPersianDigits(String(safeUnitCount))} عدد
    </span>
  );
};

export default UnitBadge;
