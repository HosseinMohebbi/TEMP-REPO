"use client";

import { useEffect, useState } from "react";
import { FileSpreadsheet, RefreshCw, UserPlus } from "lucide-react";
import type { GetAllPeopleGroupsItemServiceOutputDTO } from "@/Application/PeopleGroups/DTOs/Output/GetAllPeopleGroupsServiceOutputDTO";
import { ChangePeopleGroupStatusService } from "@/Application/PeopleGroups/Services/ChangePeopleGroupStatusService";
import { GetAllPeopleGroupsService } from "@/Application/PeopleGroups/Services/GetAllPeopleGroupsService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { CreateGroupModal } from "./CreateGroupModal";
import { EditGroupModal } from "./EditGroupModal";
import { GroupCreditModal } from "./GroupCredits/GroupCreditModal";
import GroupsContainerHeader from "./GroupsContainerHeader";
import GroupsContainerItem from "./GroupsContainerItem";

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20] as const;

export function GroupsManagementPage() {
  const [groups, setGroups] = useState<GetAllPeopleGroupsItemServiceOutputDTO[]>(
    [],
  );
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    10,
  );
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingGroup, setEditingGroup] =
    useState<GetAllPeopleGroupsItemServiceOutputDTO | null>(null);
  const [creditingGroup, setCreditingGroup] =
    useState<GetAllPeopleGroupsItemServiceOutputDTO | null>(null);
  const [togglingGroupId, setTogglingGroupId] = useState<number | null>(null);

  const loadGroups = async (
    targetPage = page,
    targetPageSize = pageSize,
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllPeopleGroupsService(
        new HttpClient(),
      ).GetAll({
        Page: targetPage,
        PageSize: targetPageSize,
      });

      setGroups(result.Items);
      setPage(result.Page);
      setTotalPages(Math.max(result.TotalPages, 1));
      setTotalCount(result.TotalCount);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری لیست گروه‌ها ناموفق بود.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadGroups(page, pageSize);
  }, [page, pageSize]);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).filter((pageNumber) => {
    if (totalPages <= 7) {
      return true;
    }
    if (pageNumber === 1 || pageNumber === totalPages) {
      return true;
    }
    return Math.abs(pageNumber - page) <= 1;
  });

  const handleToggleStatus = async (
    group: GetAllPeopleGroupsItemServiceOutputDTO,
  ) => {
    setTogglingGroupId(group.Id);
    setStatusMessage(null);

    const service = new ChangePeopleGroupStatusService(new HttpClient());
    const result = group.IsActive
      ? await service.Deactivate(group.Id)
      : await service.Activate(group.Id);

    setTogglingGroupId(null);
    setStatusMessage(result.Message);

    if (result.Success) {
      await loadGroups(page, pageSize);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          لیست گروه‌ها
        </h1>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() =>
              setStatusMessage("همگام‌سازی گروه‌ها به‌زودی فعال می‌شود.")
            }
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
          >
            <RefreshCw className="size-4" aria-hidden strokeWidth={2} />
            همگام‌سازی گروه‌ها
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusMessage("ایمپورت از اکسل به‌زودی فعال می‌شود.")
            }
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand bg-white px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft sm:w-auto"
          >
            <FileSpreadsheet className="size-4" aria-hidden strokeWidth={2} />
            ایمپورت از اکسل
          </button>

          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface sm:w-auto"
          >
            <UserPlus className="size-4" aria-hidden strokeWidth={2} />
            ثبت دستی گروه
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          مجموع {toPersianDigits(totalCount)} گروه
        </p>
        <label className="inline-flex items-center gap-2 text-sm text-foreground">
          تعداد نمایش در صفحه
          <select
            value={pageSize}
            onChange={(event) => {
              setPageSize(
                Number(event.target.value) as (typeof PAGE_SIZE_OPTIONS)[number],
              );
              setPage(1);
            }}
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {toPersianDigits(size)}
              </option>
            ))}
          </select>
        </label>
      </div>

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

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="overflow-x-auto rounded-xl border border-border">
          <div className="w-full min-w-[72rem]">
            <GroupsContainerHeader />
            {isLoading ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                در حال بارگذاری...
              </p>
            ) : groups.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                گروهی یافت نشد.
              </p>
            ) : (
              groups.map((group) => (
                <GroupsContainerItem
                  key={group.Id}
                  name={group.Name}
                  code={group.Code ?? ""}
                  managerName={group.ManagerName}
                  managerPhoneNumber={group.ManagerPhoneNumber}
                  managerNationalId={group.ManagerNationalId}
                  providerNames={group.Providers.map(
                    (provider) => provider.Name,
                  ).filter(Boolean)}
                  isActive={group.IsActive}
                  isToggling={togglingGroupId === group.Id}
                  onToggleStatus={() => {
                    void handleToggleStatus(group);
                  }}
                  onEdit={() => setEditingGroup(group)}
                  onViewCredits={() => setCreditingGroup(group)}
                />
              ))
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || isLoading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
            >
              قبلی
            </button>

            {pageNumbers.map((pageNumber, index) => {
              const previous = pageNumbers[index - 1];
              const showEllipsis =
                previous != null && pageNumber - previous > 1;

              return (
                <span
                  key={pageNumber}
                  className="inline-flex items-center gap-2"
                >
                  {showEllipsis ? (
                    <span className="px-1 text-sm text-muted">…</span>
                  ) : null}
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => setPage(pageNumber)}
                    className={`inline-flex min-w-9 cursor-pointer items-center justify-center rounded-xl px-2.5 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                      pageNumber === page
                        ? "bg-brand text-white"
                        : "border border-border bg-white text-foreground hover:bg-surface"
                    }`}
                  >
                    {toPersianDigits(pageNumber)}
                  </button>
                </span>
              );
            })}

            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
            >
              بعدی
            </button>
          </div>
        </div>
      </div>

      <CreateGroupModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => {
          setPage(1);
          void loadGroups(1, pageSize);
        }}
      />

      <EditGroupModal
        isOpen={editingGroup !== null}
        groupId={editingGroup?.Id ?? null}
        isActive={editingGroup?.IsActive ?? true}
        onClose={() => setEditingGroup(null)}
        onUpdated={() => {
          void loadGroups(page, pageSize);
        }}
      />

      <GroupCreditModal
        isOpen={creditingGroup !== null}
        groupId={creditingGroup?.Id ?? null}
        groupName={creditingGroup?.Name ?? ""}
        providers={creditingGroup?.Providers ?? []}
        onClose={() => setCreditingGroup(null)}
      />
    </div>
  );
}
