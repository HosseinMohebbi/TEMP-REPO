import type { GetGroupCreditsItemServiceOutputDTO } from "@/Application/GroupCredits/DTOs/Output/GetGroupCreditsServiceOutputDTO";
import { GroupCreditCard } from "./GroupCreditCard";

export type GroupCreditListProps = {
  credits: GetGroupCreditsItemServiceOutputDTO[];
  togglingCreditId: number | null;
  onToggleStatus: (credit: GetGroupCreditsItemServiceOutputDTO) => void;
};

export function GroupCreditList({
  credits,
  togglingCreditId,
  onToggleStatus,
}: GroupCreditListProps) {
  if (credits.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
        هنوز اعتباری برای این گروه تخصیص داده نشده است.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {credits.map((credit, index) => (
        <GroupCreditCard
          key={credit.Id}
          index={index + 1}
          amount={credit.Amount}
          startsAt={credit.StartsAt}
          endsAt={credit.EndsAt}
          isActive={credit.IsActive}
          isToggling={togglingCreditId === credit.Id}
          onToggleStatus={() => onToggleStatus(credit)}
        />
      ))}
    </div>
  );
}
