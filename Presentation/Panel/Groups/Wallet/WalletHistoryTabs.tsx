"use client";

import { useState } from "react";
import DepositHistory from "./DepositHistory";
import WithdrawHistory from "./WithdrawHistory";

type HistoryTab = "deposit" | "withdraw";

type WalletHistoryTabsProps = {
  peopleGroupId: number;
  providerId?: number | null;
  refreshKey?: number;
};

const WalletHistoryTabs = ({
  peopleGroupId,
  providerId = null,
  refreshKey = 0,
}: WalletHistoryTabsProps) => {
  const [activeTab, setActiveTab] = useState<HistoryTab>("deposit");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        <button
          type="button"
          onClick={() => setActiveTab("deposit")}
          className={`inline-flex cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "deposit"
              ? "bg-brand text-white"
              : "bg-surface text-muted hover:bg-border/50 hover:text-foreground"
          }`}
        >
          تاریخچه واریز
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("withdraw")}
          className={`inline-flex cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "withdraw"
              ? "bg-brand text-white"
              : "bg-surface text-muted hover:bg-border/50 hover:text-foreground"
          }`}
        >
          تاریخچه برداشت
        </button>
      </div>

      {activeTab === "deposit" ? (
        <DepositHistory
          peopleGroupId={peopleGroupId}
          providerId={providerId}
          refreshKey={refreshKey}
        />
      ) : (
        <WithdrawHistory
          peopleGroupId={peopleGroupId}
          refreshKey={refreshKey}
        />
      )}
    </div>
  );
};

export default WalletHistoryTabs;
