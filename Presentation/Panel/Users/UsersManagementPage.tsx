"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { ChangeUserStatusService } from "@/Application/Users/Services/ChangeUserStatusService";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { CreateUserModal } from "./CreateUserModal";
import { EditUserModal } from "./EditUserModal";
import UsersContainerHeader from "./UsersContainerHeader";
import UsersContainerItem from "./UsersContainerItem";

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

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="overflow-x-auto rounded-xl border border-border">
          <div className="w-full min-w-[56rem]">
            <UsersContainerHeader />
            {isLoading ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                در حال بارگذاری...
              </p>
            ) : users.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                کاربری یافت نشد.
              </p>
            ) : (
              users.map((user) => (
                <UsersContainerItem
                  key={user.Id}
                  firstName={user.FirstName ?? ""}
                  lastName={user.LastName ?? ""}
                  nationalId={user.NationalId ?? ""}
                  phoneNumber={user.PhoneNumber ?? ""}
                  userName={user.UserName ?? ""}
                  isActive={user.IsActive}
                  isToggling={togglingUserId === user.Id}
                  onToggleStatus={() => {
                    void handleToggleStatus(user);
                  }}
                  onEdit={() => setEditingUserId(user.Id)}
                />
              ))
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
              className="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-border bg-white px-4 text-sm font-bold text-brand transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              قبلی
            </button>
            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() => {
                void loadUsers(page + 1);
              }}
              className="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-border bg-white px-4 text-sm font-bold text-brand transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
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
