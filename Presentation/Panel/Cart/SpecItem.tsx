"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type SpecItemProps = {
  label: string;
  value: string;
};

const SpecItem = ({ label, value }: SpecItemProps) => {
  return (
    <span className="inline-flex flex-wrap gap-1 text-sm">
      <span className="font-medium text-foreground">{label}:</span>
      <span className="text-muted">{toPersianDigits(value || "—")}</span>
    </span>
  );
};

export default SpecItem;
