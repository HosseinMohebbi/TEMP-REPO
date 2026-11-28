"use client";

import Link from "next/link";
import PrintBotton from "@/Presentation/Panel/StockOutboundManaging/PrintBotton";

type PrintPageActionsProps = {
  backHref: string;
  backLabel?: string;
};

const PrintPageActions = ({
  backHref,
  backLabel = "بازگشت به کارتابل انبار",
}: PrintPageActionsProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2 print:hidden">
      <PrintBotton
        onClick={() => {
          window.print();
        }}
      />
      <Link
        href={backHref}
        className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-4 text-sm font-bold text-brand transition-colors hover:bg-surface"
      >
        {backLabel}
      </Link>
    </div>
  );
};

export default PrintPageActions;
