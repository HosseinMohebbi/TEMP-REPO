"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { ActiveUserService } from "@/Application/Users/Services/ActiveUserService";
import { DeActivateUserService } from "@/Application/Users/Services/DeActivateUserService";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { HardDeleteUserService } from "@/Application/Users/Services/HardDeleteUserService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ConfirmDeleteModal } from "@/Presentation/Panel/Stocks/ConfirmDeleteModal";
import { ChangeUserPasswordModal } from "./ChangeUserPasswordModal";
import { ConfirmUserStatusModal } from "./ConfirmUserStatusModal";
import { CreateUserModal } from "./CreateUserModal";
import { EditUserModal } from "./EditUserModal";
import UsersContainerHeader from "./UsersContainerHeader";
import UsersContainerItem from "./UsersContainerItem";

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20] as const;

export function UsersManagementPage() {
  const [users, setUsers] = useState<GetAllUsersItemServiceOutputDTO[]>([]);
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
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [passwordUserId, setPasswordUserId] = useState<number | null>(null);
  const [statusTargetUser, setStatusTargetUser] =
    useState<GetAllUsersItemServiceOutputDTO | null>(null);
  const [isStatusSubmitting, setIsStatusSubmitting] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [deletingUser, setDeletingUser] =
    useState<GetAllUsersItemServiceOutputDTO | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);

  const loadUsers = async (targetPage = page, targetPageSize = pageSize) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllUsersService(new HttpClient()).GetAll({
        Page: targetPage,
        PageSize: targetPageSize,
      });

      setUsers(result.Items);
      setPage(result.Page);
      setTotalPages(Math.max(result.TotalPages, 1));
      setTotalCount(result.TotalCount);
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
    let cancelled = false;

    const run = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await new GetAllUsersService(new HttpClient()).GetAll({
          Page: page,
          PageSize: pageSize,
        });

        if (cancelled) {
          return;
        }

        setUsers(result.Items);
        setPage(result.Page);
        setTotalPages(Math.max(result.TotalPages, 1));
        setTotalCount(result.TotalCount);
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری لیست کاربران ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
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

  const getUserLabel = (user: GetAllUsersItemServiceOutputDTO) => {
    const fullName = `${user.FirstName ?? ""} ${user.LastName ?? ""}`.trim();
    return fullName || user.UserName || `کاربر #${user.Id}`;
  };

  const handleRequestToggleStatus = (
    user: GetAllUsersItemServiceOutputDTO,
  ) => {
    setStatusMessage(null);
    setStatusFeedback(null);
    setStatusTargetUser(user);
  };

  const handleConfirmToggleStatus = async () => {
    if (!statusTargetUser) {
      return;
    }

    setIsStatusSubmitting(true);
    setStatusFeedback(null);
    setStatusMessage(null);

    const http = new HttpClient();
    const result = statusTargetUser.IsActive
      ? await new DeActivateUserService(http).DeActivate(statusTargetUser.Id)
      : await new ActiveUserService(http).Active(statusTargetUser.Id);

    setIsStatusSubmitting(false);

    if (!result.Success) {
      setStatusFeedback(result.Message);
      return;
    }

    setStatusTargetUser(null);
    setStatusMessage(result.Message);
    await loadUsers(page, pageSize);
  };

  const handleRequestDelete = (user: GetAllUsersItemServiceOutputDTO) => {
    setStatusMessage(null);
    setDeleteFeedback(null);
    setDeletingUser(user);
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);
    setStatusMessage(null);

    const result = await new HardDeleteUserService(
      new HttpClient(),
    ).HardDelete(deletingUser.Id);

    setIsDeleting(false);

    if (!result.Success) {
      setDeleteFeedback(result.Message);
      return;
    }

    setDeletingUser(null);
    setStatusMessage(result.Message);
    await loadUsers(page, pageSize);
  };

  return (
    <div className="min-w-0 max-w-full space-y-4">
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

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          مجموع {toPersianDigits(totalCount)} کاربر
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
        <p
          className={`rounded-xl px-3 py-2 text-sm ${
            statusMessage.includes("ناموفق")
              ? "bg-red-50 text-red-700"
              : "bg-brand-soft text-brand"
          }`}
        >
          {statusMessage}
        </p>
      ) : null}

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="min-w-0 max-w-full rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="min-w-0 w-full overflow-x-auto rounded-xl border border-border">
          <div className="w-max min-w-full lg:min-w-[72rem]">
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
                  isToggling={
                    isStatusSubmitting && statusTargetUser?.Id === user.Id
                  }
                  onToggleStatus={() => {
                    handleRequestToggleStatus(user);
                  }}
                  onEdit={() => setEditingUserId(user.Id)}
                  onChangePassword={() => setPasswordUserId(user.Id)}
                  onDelete={() => {
                    handleRequestDelete(user);
                  }}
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

      <CreateUserModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => {
          setPage(1);
          void loadUsers(1, pageSize);
        }}
      />

      <EditUserModal
        isOpen={editingUserId !== null}
        userId={editingUserId}
        onClose={() => setEditingUserId(null)}
        onUpdated={() => {
          void loadUsers(page, pageSize);
        }}
      />

      <ChangeUserPasswordModal
        isOpen={passwordUserId !== null}
        userId={passwordUserId}
        userLabel={(() => {
          const user = users.find((item) => item.Id === passwordUserId);
          if (!user) {
            return undefined;
          }

          const fullName =
            `${user.FirstName ?? ""} ${user.LastName ?? ""}`.trim();
          return fullName || user.UserName || undefined;
        })()}
        onClose={() => setPasswordUserId(null)}
        onChanged={() => {
          setStatusMessage("رمز عبور کاربر با موفقیت تغییر کرد.");
        }}
      />

      <ConfirmUserStatusModal
        isOpen={statusTargetUser !== null}
        userLabel={
          statusTargetUser ? getUserLabel(statusTargetUser) : ""
        }
        nextIsActive={!(statusTargetUser?.IsActive ?? false)}
        isSubmitting={isStatusSubmitting}
        feedback={statusFeedback}
        onClose={() => {
          if (isStatusSubmitting) {
            return;
          }
          setStatusTargetUser(null);
          setStatusFeedback(null);
        }}
        onConfirm={() => {
          void handleConfirmToggleStatus();
        }}
      />

      <ConfirmDeleteModal
        isOpen={deletingUser !== null}
        title="حذف کاربر"
        description={`آیا از حذف کامل کاربر «${deletingUser ? toPersianDigits(getUserLabel(deletingUser)) : ""}» مطمئن هستید؟ این عملیات قابل بازگشت نیست.`}
        isSubmitting={isDeleting}
        feedback={deleteFeedback}
        onClose={() => {
          if (isDeleting) {
            return;
          }
          setDeletingUser(null);
          setDeleteFeedback(null);
        }}
        onConfirm={() => {
          void handleConfirmDelete();
        }}
      />
    </div>
  );
}
