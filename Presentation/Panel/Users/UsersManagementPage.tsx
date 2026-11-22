"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus } from "lucide-react";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { ChangeUserStatusService } from "@/Application/Users/Services/ChangeUserStatusService";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { CreateUserModal } from "./CreateUserModal";
import { EditUserModal } from "./EditUserModal";

export function UsersManagementPage() {
  const [users, setUsers] = useState<GetAllUsersItemServiceOutputDTO[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [togglingUserId, setTogglingUserId] = useState<number | null>(null);

  const loadUsers = async (targetPage = page) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllUsersService(new HttpClient()).GetAll({
        Page: targetPage,
        PageSize: 10,
      });

      setUsers(result.Items);
      setPage(result.Page);
      setTotalPages(Math.max(result.TotalPages, 1));
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری لیست کاربران ناموفق بود.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadUsers(1);
  }, []);

  const handleToggleStatus = async (user: GetAllUsersItemServiceOutputDTO) => {
    setTogglingUserId(user.Id);
    setStatusMessage(null);

    const service = new ChangeUserStatusService(new HttpClient());
    const result = user.IsActive
      ? await service.Deactivate(user.Id)
      : await service.Activate(user.Id);

    setTogglingUserId(null);
    setStatusMessage(result.Message);

    if (result.Success) {
      await loadUsers(page);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          لیست کاربران
        </h1>
        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          <Plus className="size-4" aria-hidden strokeWidth={2} />
          افزودن کاربر
        </button>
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
          <table className="min-w-[44rem] w-full text-sm">
            <thead className="bg-surface text-foreground">
              <tr className="border-b border-border">
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام خانوادگی
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  کد ملی
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  شماره تماس
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام کاربری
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
                    colSpan={7}
                    className="px-4 py-10 text-center text-muted"
                  >
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-muted"
                  >
                    کاربری یافت نشد.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user.Id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(user.FirstName ?? "")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(user.LastName ?? "")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(user.NationalId ?? "")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(user.PhoneNumber ?? "")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(user.UserName ?? "")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          role="switch"
                          checked={user.IsActive}
                          disabled={togglingUserId === user.Id}
                          onChange={() => {
                            void handleToggleStatus(user);
                          }}
                          className="peer sr-only"
                        />
                        <span
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                            user.IsActive ? "bg-brand" : "bg-border"
                          }`}
                        >
                          <span
                            className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
                              user.IsActive ? "start-6" : "start-1"
                            }`}
                          />
                        </span>
                        <span className="text-xs text-muted">
                          {user.IsActive ? "فعال" : "غیرفعال"}
                        </span>
                      </label>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <button
                        type="button"
                        onClick={() => setEditingUserId(user.Id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
                      >
                        <Pencil className="size-3.5" aria-hidden strokeWidth={1.8} />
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
                void loadUsers(page - 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              قبلی
            </button>
            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() => {
                void loadUsers(page + 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              بعدی
            </button>
          </div>
        </div>
      </div>

      <CreateUserModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => {
          void loadUsers(1);
        }}
      />

      <EditUserModal
        isOpen={editingUserId !== null}
        userId={editingUserId}
        onClose={() => setEditingUserId(null)}
        onUpdated={() => {
          void loadUsers(page);
        }}
      />
    </div>
  );
}
