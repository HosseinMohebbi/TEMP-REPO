"use client";

import { useEffect, useState } from "react";
import { FileSpreadsheet, Pencil, RefreshCw, UserPlus } from "lucide-react";
import type { GetAllPeopleGroupsItemServiceOutputDTO } from "@/Application/PeopleGroups/DTOs/Output/GetAllPeopleGroupsServiceOutputDTO";
import { ChangePeopleGroupStatusService } from "@/Application/PeopleGroups/Services/ChangePeopleGroupStatusService";
import { GetAllPeopleGroupsService } from "@/Application/PeopleGroups/Services/GetAllPeopleGroupsService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { CreateGroupModal } from "./CreateGroupModal";
import { EditGroupModal } from "./EditGroupModal";

export function GroupsManagementPage() {
  const [groups, setGroups] = useState<GetAllPeopleGroupsItemServiceOutputDTO[]>(
    [],
  );
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingGroup, setEditingGroup] =
    useState<GetAllPeopleGroupsItemServiceOutputDTO | null>(null);
  const [togglingGroupId, setTogglingGroupId] = useState<number | null>(null);

  const loadGroups = async (targetPage = page) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllPeopleGroupsService(
        new HttpClient(),
      ).GetAll({
        Page: targetPage,
        PageSize: 10,
      });

      setGroups(result.Items);
      setPage(result.Page);
      setTotalPages(Math.max(result.TotalPages, 1));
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
    void loadGroups(1);
  }, []);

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
      await loadGroups(page);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          مدیریت گروه‌ها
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

      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="-mx-px overflow-x-auto">
          <table className="min-w-[72rem] w-full text-sm">
            <thead className="bg-surface text-foreground">
              <tr className="border-b border-border">
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام گروه
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  شناسه گروه
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  تأمین‌کننده‌ها
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام مسئول
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  موبایل مسئول
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  کدملی مسئول
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  آدرس گروه
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  استان
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  شهرستان
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  وضعیت
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={11}
                    className="px-4 py-10 text-center text-muted"
                  >
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : groups.length === 0 ? (
                <tr>
                  <td
                    colSpan={11}
                    className="px-4 py-10 text-center text-muted"
                  >
                    گروهی یافت نشد.
                  </td>
                </tr>
              ) : (
                groups.map((group) => (
                  <tr
                    key={group.Id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.Name || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.Id)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(
                        group.Providers.length > 0
                          ? group.Providers.map((provider) => provider.Name)
                              .filter(Boolean)
                              .join("، ")
                          : "—",
                      )}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.ManagerName || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.ManagerPhoneNumber || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.ManagerNationalId || "—")}
                    </td>
                    <td className="max-w-[14rem] truncate px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.Address || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.Province || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(group.City || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          role="switch"
                          checked={group.IsActive}
                          disabled={togglingGroupId === group.Id}
                          onChange={() => {
                            void handleToggleStatus(group);
                          }}
                          className="peer sr-only"
                        />
                        <span
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                            group.IsActive ? "bg-brand" : "bg-border"
                          }`}
                        >
                          <span
                            className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
                              group.IsActive ? "start-6" : "start-1"
                            }`}
                          />
                        </span>
                        <span className="text-xs text-muted">
                          {group.IsActive ? "فعال" : "غیرفعال"}
                        </span>
                      </label>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <button
                        type="button"
                        onClick={() => setEditingGroup(group)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
                      >
                        <Pencil
                          className="size-3.5"
                          aria-hidden
                          strokeWidth={1.8}
                        />
                        ویرایش
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <p className="text-xs text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || isLoading}
              onClick={() => {
                void loadGroups(page - 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              قبلی
            </button>
            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() => {
                void loadGroups(page + 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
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
          void loadGroups(1);
        }}
      />

      <EditGroupModal
        isOpen={editingGroup !== null}
        groupId={editingGroup?.Id ?? null}
        isActive={editingGroup?.IsActive ?? true}
        onClose={() => setEditingGroup(null)}
        onUpdated={() => {
          void loadGroups(page);
        }}
      />
    </div>
  );
}
