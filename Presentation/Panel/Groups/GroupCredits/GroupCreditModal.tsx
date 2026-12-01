"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import type { GetGroupCreditsItemServiceOutputDTO } from "@/Application/GroupCredits/DTOs/Output/GetGroupCreditsServiceOutputDTO";
import { AllocateGroupCreditService } from "@/Application/GroupCredits/Services/AllocateGroupCreditService";
import { ChangeGroupCreditStatusService } from "@/Application/GroupCredits/Services/ChangeGroupCreditStatusService";
import { GetGroupCreditsService } from "@/Application/GroupCredits/Services/GetGroupCreditsService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import {
  GroupCreditAllocateForm,
  type GroupCreditAllocateFormValues,
} from "./GroupCreditAllocateForm";
import { GroupCreditList } from "./GroupCreditList";

type GroupCreditModalProps = {
  isOpen: boolean;
  groupId: number | null;
  groupName: string;
  onClose: () => void;
};

export function GroupCreditModal({
  isOpen,
  groupId,
  groupName,
  onClose,
}: GroupCreditModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [credits, setCredits] = useState<GetGroupCreditsItemServiceOutputDTO[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isAllocateOpen, setIsAllocateOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [allocateFeedback, setAllocateFeedback] = useState<string | null>(null);
  const [togglingCreditId, setTogglingCreditId] = useState<number | null>(null);
  const [allocateFormKey, setAllocateFormKey] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const loadCredits = async (targetGroupId: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetGroupCreditsService(
        new HttpClient(),
      ).GetByGroupId({
        PeopleGroupId: targetGroupId,
      });

      setCredits(result.Items);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری اعتبارهای گروه ناموفق بود.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen || groupId == null) {
      setCredits([]);
      setError(null);
      setStatusMessage(null);
      setIsAllocateOpen(false);
      setAllocateFeedback(null);
      setIsSubmitting(false);
      setTogglingCreditId(null);
      return;
    }

    setStatusMessage(null);
    void loadCredits(groupId);
  }, [isOpen, groupId]);

  if (!isOpen || groupId == null) {
    return null;
  }

  const title = `مشاهده و تخصیص اعتبار — ${toPersianDigits(groupName || "گروه")}`;

  const handleAllocate = async (values: GroupCreditAllocateFormValues) => {
    setIsSubmitting(true);
    setAllocateFeedback(null);
    setStatusMessage(null);

    const result = await new AllocateGroupCreditService(
      new HttpClient(),
    ).Allocate({
      PeopleGroupId: groupId,
      Amount: values.Amount,
      StartsAt: values.StartsAt,
      EndsAt: values.EndsAt,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setAllocateFeedback(result.Message);
      return;
    }

    setStatusMessage(result.Message);
    setIsAllocateOpen(false);
    setAllocateFeedback(null);
    setAllocateFormKey((current) => current + 1);
    await loadCredits(groupId);
  };

  const handleToggleStatus = async (
    credit: GetGroupCreditsItemServiceOutputDTO,
  ) => {
    setTogglingCreditId(credit.Id);
    setStatusMessage(null);

    const service = new ChangeGroupCreditStatusService(new HttpClient());
    const result = credit.IsActive
      ? await service.Deactivate(credit.Id)
      : await service.Activate(credit.Id);

    setTogglingCreditId(null);
    setStatusMessage(result.Message);

    if (!result.Success) {
      return;
    }

    setCredits((current) =>
      current.map((item) =>
        item.Id === credit.Id
          ? { ...item, IsActive: !credit.IsActive }
          : item,
      ),
    );
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-hidden bg-white shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
          <h2 className="text-base font-bold text-foreground sm:text-lg">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-border/60 hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
          {!isAllocateOpen ? (
            <button
              type="button"
              onClick={() => {
                setIsAllocateOpen(true);
                setAllocateFeedback(null);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              <Plus className="size-4" aria-hidden strokeWidth={2} />
              تخصیص اعتبار
            </button>
          ) : (
            <GroupCreditAllocateForm
              key={allocateFormKey}
              isSubmitting={isSubmitting}
              feedback={allocateFeedback}
              onCancel={() => {
                setIsAllocateOpen(false);
                setAllocateFeedback(null);
                setAllocateFormKey((current) => current + 1);
              }}
              onSubmit={handleAllocate}
            />
          )}

          {statusMessage ? (
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
              {statusMessage}
            </p>
          ) : null}

          {error ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          {isLoading ? (
            <p className="py-10 text-center text-sm text-muted">
              در حال بارگذاری اعتبارها...
            </p>
          ) : (
            <GroupCreditList
              credits={credits}
              togglingCreditId={togglingCreditId}
              onToggleStatus={(credit) => {
                void handleToggleStatus(credit);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
