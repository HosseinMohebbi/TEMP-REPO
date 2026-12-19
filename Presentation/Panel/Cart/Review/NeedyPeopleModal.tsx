"use client";

import { useEffect, useRef, useState } from "react";
import { Gender } from "@/Application/Domain/Enums/Gender";
import type { GetNeedyPeopleItemServiceOutputDTO } from "@/Application/NeedyPeople/Services/GetNeedyPeopleService";
import { DeleteNeedyPersonService } from "@/Application/NeedyPeople/Services/DeleteNeedyPersonService";
import { GetNeedyPeopleService } from "@/Application/NeedyPeople/Services/GetNeedyPeopleService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ConfirmDeleteModal } from "@/Presentation/Panel/Stocks/ConfirmDeleteModal";
import { CreateNeedyPersonSection } from "./NeedyPeopleModalComponents/CreateNeedyPersonSection";
import { NeedyPeopleListSection } from "./NeedyPeopleModalComponents/NeedyPeopleListSection";
import {
  NeedyPeopleQuerySection,
  type NeedyPeopleQueryFilters,
} from "./NeedyPeopleModalComponents/NeedyPeopleQuerySection";

type NeedyPeopleModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const EMPTY_FILTERS: NeedyPeopleQueryFilters = {
  FirstName: "",
  LastName: "",
  NationalId: "",
  Gender: "",
  ProvinceId: "",
  CityId: "",
};

const PAGE_SIZE = 10;

const toOptionalNumber = (value: string): number | null => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const toOptionalGender = (value: string): Gender | null => {
  const parsed = Number(value);
  if (parsed === Gender.MALE || parsed === Gender.FEMALE) {
    return parsed;
  }
  return null;
};

export default function NeedyPeopleModal({
  isOpen,
  onClose,
}: NeedyPeopleModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [draftFilters, setDraftFilters] =
    useState<NeedyPeopleQueryFilters>(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<NeedyPeopleQueryFilters>(EMPTY_FILTERS);
  const [items, setItems] = useState<GetNeedyPeopleItemServiceOutputDTO[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [editingPerson, setEditingPerson] =
    useState<GetNeedyPeopleItemServiceOutputDTO | null>(null);
  const [deletingPerson, setDeletingPerson] =
    useState<GetNeedyPeopleItemServiceOutputDTO | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !deletingPerson) {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [deletingPerson, isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    dialogRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    let cancelled = false;

    const loadPeople = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoading(true);
      setListError(null);

      try {
        const result = await new GetNeedyPeopleService(new HttpClient()).Get({
          FirstName: appliedFilters.FirstName,
          LastName: appliedFilters.LastName,
          NationalId: appliedFilters.NationalId,
          Gender: toOptionalGender(appliedFilters.Gender),
          ProvinceId: toOptionalNumber(appliedFilters.ProvinceId),
          CityId: toOptionalNumber(appliedFilters.CityId),
          Page: page,
          PageSize: PAGE_SIZE,
        });

        if (cancelled) {
          return;
        }

        setItems(result.Items);
        setPage(result.Page);
        setTotalPages(Math.max(result.TotalPages, 1));
      } catch (loadError) {
        if (!cancelled) {
          setItems([]);
          setListError(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری لیست افراد نیازمند ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadPeople();

    return () => {
      cancelled = true;
    };
  }, [appliedFilters, isOpen, page, reloadKey]);

  if (!isOpen) {
    return null;
  }

  const handleSearch = () => {
    setPage(1);
    setAppliedFilters(draftFilters);
  };

  const handleFilterChange = (nextFilters: NeedyPeopleQueryFilters) => {
    const shouldApplyNow =
      nextFilters.Gender !== draftFilters.Gender ||
      nextFilters.ProvinceId !== draftFilters.ProvinceId ||
      nextFilters.CityId !== draftFilters.CityId;

    setDraftFilters(nextFilters);

    if (shouldApplyNow) {
      setPage(1);
      setAppliedFilters(nextFilters);
    }
  };

  const handleSaved = () => {
    setEditingPerson(null);
    setReloadKey((current) => current + 1);
  };

  const handleDelete = async () => {
    if (!deletingPerson) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);

    try {
      await new DeleteNeedyPersonService(new HttpClient()).Delete(
        deletingPerson.NeedyPersonId,
      );
      setDeletingPerson(null);
      setReloadKey((current) => current + 1);
    } catch (deleteError) {
      setDeleteFeedback(
        deleteError instanceof Error
          ? deleteError.message
          : "حذف فرد نیازمند ناموفق بود.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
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
          aria-label="بانک اطلاعاتی دریافت‌کنندگان"
          tabIndex={-1}
          className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-6xl sm:rounded-2xl sm:p-6"
        >
          <div className="mb-5 flex items-start justify-between gap-3">
            <h2 className="text-lg font-bold text-foreground">
              بانک اطلاعاتی دریافت‌کنندگان
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              بستن
            </button>
          </div>

          <div className="space-y-5">
            <CreateNeedyPersonSection
              key={editingPerson?.NeedyPersonId ?? "create"}
              editingPerson={editingPerson}
              onSaved={handleSaved}
              onCancelEdit={() => setEditingPerson(null)}
            />

            <NeedyPeopleQuerySection
              filters={draftFilters}
              isSearching={isLoading}
              onChange={handleFilterChange}
              onSearch={handleSearch}
            />

            <NeedyPeopleListSection
              items={items}
              isLoading={isLoading}
              error={listError}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              onEdit={setEditingPerson}
              onDelete={(person) => {
                setDeleteFeedback(null);
                setDeletingPerson(person);
              }}
            />
          </div>
        </div>
      </div>

      <ConfirmDeleteModal
        isOpen={deletingPerson !== null}
        title="حذف دریافت‌کننده"
        description={
          deletingPerson
            ? `آیا از حذف ${deletingPerson.FullName || "این فرد"} مطمئن هستید؟`
            : ""
        }
        isSubmitting={isDeleting}
        feedback={deleteFeedback}
        onClose={() => {
          if (!isDeleting) {
            setDeletingPerson(null);
            setDeleteFeedback(null);
          }
        }}
        onConfirm={() => {
          void handleDelete();
        }}
      />
    </>
  );
}
