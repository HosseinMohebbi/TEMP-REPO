"use client";

import { usePathname } from "next/navigation";
import { getPathLabel } from "./pathLabels";

const CurrentPath = () => {
  const pathname = usePathname();
  const label = getPathLabel(pathname);

  return (
    <div className="truncate text-sm font-medium text-foreground">{label}</div>
  );
};

export default CurrentPath;
