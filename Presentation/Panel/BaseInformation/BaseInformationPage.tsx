"use client";

import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  BaseInformationFields,
  MainColorOptions,
  type BaseInformationFieldId,
} from "@/Application/Attributes/Constants/BaseInformationFields";
import { DeleteAttributeService } from "@/Application/Attributes/Services/DeleteAttributeService";
import {
  ProductBrandsService,
  type ProductBrandItemDTO,
} from "@/Application/Attributes/Services/ProductBrandsService";
import {
  ProductColorsService,
  type ProductColorItemDTO,
} from "@/Application/Attributes/Services/ProductColorsService";
import {
  ProductMaterialsService,
  type ProductMaterialItemDTO,
} from "@/Application/Attributes/Services/ProductMaterialsService";
import {
  ProductSizeUnitsService,
  type ProductSizeUnitItemDTO,
} from "@/Application/Attributes/Services/ProductSizeUnitsService";
import {
  ProductSubCategoriesService,
  type ProductSubCategoryItemDTO,
} from "@/Application/Attributes/Services/ProductSubCategoriesService";
import {
  ProductTypesService,
  type ProductTypeItemDTO,
} from "@/Application/Attributes/Services/ProductTypesService";
import {
  ProductMainCategoriesService,
  type ProductMainCategoryItemDTO,
} from "@/Application/Products/Services/ProductMainCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ConfirmDeleteModal } from "@/Presentation/Panel/Stocks/ConfirmDeleteModal";
import SwitchButton from "@/Presentation/Panel/ui/SwitchButton";
import {
  AttributeValueModal,
  type AttributeValueFormState,
} from "./AttributeValueModal";
import { ConfirmBaseInformationStatusModal } from "./ConfirmBaseInformationStatusModal";

type TableRow = {
  Id: number;
  Title: string;
  Extra?: string;
  ParentName?: string;
  IsActive: boolean;
  Raw: AttributeValueFormState & { Id: number };
};

const emptyForm: AttributeValueFormState = {
  Name: "",
  Code: "",
  MainColor: "",
  ProductCategoryId: "",
  SubCategoryId: "",
  ImageFileId: "0",
};

function mainColorLabel(value: number) {
  return (
    MainColorOptions.find((option) => option.Id === value)?.Label ??
    String(value)
  );
}

async function changeRowStatus(
  fieldId: BaseInformationFieldId,
  row: TableRow,
) {
  const http = new HttpClient();
  const nextIsActive = !row.IsActive;

  if (fieldId === "product-colors") {
    const service = new ProductColorsService(http);
    return nextIsActive ? service.Active(row.Id) : service.DeActive(row.Id);
  }

  if (fieldId === "product-sizeunits") {
    const service = new ProductSizeUnitsService(http);
    return nextIsActive ? service.Active(row.Id) : service.DeActive(row.Id);
  }

  if (fieldId === "product-maincategories") {
    const service = new ProductMainCategoriesService(http);
    return nextIsActive ? service.Active(row.Id) : service.DeActive(row.Id);
  }

  if (fieldId === "product-subcategories") {
    const service = new ProductSubCategoriesService(http);
    return nextIsActive ? service.Active(row.Id) : service.DeActive(row.Id);
  }

  if (fieldId === "product-brands") {
    const service = new ProductBrandsService(http);
    return nextIsActive ? service.Active(row.Id) : service.DeActive(row.Id);
  }

  if (fieldId === "product-materials") {
    const service = new ProductMaterialsService(http);
    return nextIsActive ? service.Active(row.Id) : service.DeActive(row.Id);
  }

  const service = new ProductTypesService(http);
  return nextIsActive ? service.Active(row.Id) : service.DeActive(row.Id);
}

async function deleteRow(fieldId: BaseInformationFieldId, row: TableRow) {
  const service = new DeleteAttributeService(new HttpClient());
  const input = { Id: row.Id };

  if (fieldId === "product-colors") {
    return service.DeleteProductColor(input);
  }

  if (fieldId === "product-sizeunits") {
    return service.DeleteProductSizeUnit(input);
  }

  if (fieldId === "product-maincategories") {
    return service.DeleteProductMainCategory(input);
  }

  if (fieldId === "product-subcategories") {
    return service.DeleteProductSubCategory(input);
  }

  if (fieldId === "product-brands") {
    return service.DeleteProductBrand(input);
  }

  if (fieldId === "product-materials") {
    return service.DeleteProductMaterial(input);
  }

  return service.DeleteProductType(input);
}

export function BaseInformationPage() {
  const [fieldId, setFieldId] =
    useState<BaseInformationFieldId>("product-maincategories");
  const [categoryId, setCategoryId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");

  const [categories, setCategories] = useState<ProductMainCategoryItemDTO[]>(
    [],
  );
  const [subCategories, setSubCategories] = useState<
    ProductSubCategoryItemDTO[]
  >([]);
  const [rows, setRows] = useState<TableRow[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<TableRow | null>(null);

  const [statusTargetRow, setStatusTargetRow] = useState<TableRow | null>(null);
  const [isStatusSubmitting, setIsStatusSubmitting] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const [deletingRow, setDeletingRow] = useState<TableRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);

  const fieldLabel =
    BaseInformationFields.find((item) => item.Id === fieldId)?.Label ?? "";

  const needsCategoryFilter =
    fieldId === "product-subcategories" ||
    fieldId === "product-brands" ||
    fieldId === "product-materials" ||
    fieldId === "product-types";

  const needsSubCategoryFilter =
    fieldId === "product-brands" ||
    fieldId === "product-materials" ||
    fieldId === "product-types";

  const canEdit = fieldId !== "product-maincategories";

  const canLoadList = useMemo(() => {
    if (fieldId === "product-subcategories") {
      return Boolean(categoryId);
    }
    if (needsSubCategoryFilter) {
      return Boolean(subCategoryId);
    }
    return true;
  }, [fieldId, categoryId, subCategoryId, needsSubCategoryFilter]);

  const refreshFilterLists = async () => {
    try {
      const http = new HttpClient();
      const nextCategories = await new ProductMainCategoriesService(
        http,
      ).GetAll();
      setCategories(nextCategories);

      if (needsCategoryFilter && categoryId) {
        const nextSubCategories = await new ProductSubCategoriesService(
          http,
        ).GetAll(Number(categoryId));
        setSubCategories(nextSubCategories);
      }
    } catch {
      // Keep the current filter lists if refresh fails.
    }
  };

  useEffect(() => {
    let cancelled = false;

    const loadCategories = async () => {
      try {
        const result = await new ProductMainCategoriesService(
          new HttpClient(),
        ).GetAll();
        if (!cancelled) {
          setCategories(result);
        }
      } catch {
        if (!cancelled) {
          setCategories([]);
        }
      }
    };

    void loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadSubCategories = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      if (!needsCategoryFilter || !categoryId) {
        setSubCategories([]);
        setSubCategoryId("");
        return;
      }

      try {
        const result = await new ProductSubCategoriesService(
          new HttpClient(),
        ).GetAll(Number(categoryId));
        if (!cancelled) {
          setSubCategories(result);
        }
      } catch {
        if (!cancelled) {
          setSubCategories([]);
        }
      }
    };

    void loadSubCategories();

    return () => {
      cancelled = true;
    };
  }, [needsCategoryFilter, categoryId]);

  const loadRows = async () => {
    if (!canLoadList) {
      setRows([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const http = new HttpClient();

      if (fieldId === "product-colors") {
        const items = await new ProductColorsService(http).GetAll();
        setRows(
          items.map((item: ProductColorItemDTO) => ({
            Id: item.Id,
            Title: item.Name,
            Extra: mainColorLabel(item.MainColor),
            IsActive: item.IsActive,
            Raw: {
              Id: item.Id,
              Name: item.Name,
              Code: "",
              MainColor: String(item.MainColor),
              ProductCategoryId: "",
              SubCategoryId: "",
              ImageFileId: "0",
            },
          })),
        );
      } else if (fieldId === "product-sizeunits") {
        const items = await new ProductSizeUnitsService(http).GetAll();
        setRows(
          items.map((item: ProductSizeUnitItemDTO) => ({
            Id: item.Id,
            Title: item.Name,
            IsActive: item.IsActive,
            Raw: {
              Id: item.Id,
              Name: item.Name,
              Code: "",
              MainColor: "",
              ProductCategoryId: "",
              SubCategoryId: "",
              ImageFileId: "0",
            },
          })),
        );
      } else if (fieldId === "product-maincategories") {
        const items = await new ProductMainCategoriesService(http).GetAll();
        setCategories(items);
        setRows(
          items.map((item) => ({
            Id: item.Id,
            Title: item.Name,
            Extra: item.Code || "—",
            IsActive: item.IsActive,
            Raw: {
              Id: item.Id,
              Name: item.Name,
              Code: item.Code ?? "",
              MainColor: "",
              ProductCategoryId: "",
              SubCategoryId: "",
              ImageFileId: String(item.ImageFileId ?? 0),
            },
          })),
        );
      } else if (fieldId === "product-subcategories") {
        const items = await new ProductSubCategoriesService(http).GetAll(
          Number(categoryId),
        );
        setRows(
          items.map((item) => ({
            Id: item.Id,
            Title: item.Name,
            ParentName: item.ParentName,
            Extra: item.Code || "—",
            IsActive: item.IsActive,
            Raw: {
              Id: item.Id,
              Name: item.Name,
              Code: item.Code ?? "",
              MainColor: "",
              ProductCategoryId: String(item.ParentId || categoryId),
              SubCategoryId: "",
              ImageFileId: String(item.ImageFileId ?? 0),
            },
          })),
        );
      } else if (fieldId === "product-brands") {
        const items = await new ProductBrandsService(http).GetAll(
          Number(subCategoryId),
        );
        setRows(
          items.map((item: ProductBrandItemDTO) => ({
            Id: item.Id,
            Title: item.Name,
            IsActive: item.IsActive,
            Raw: {
              Id: item.Id,
              Name: item.Name,
              Code: "",
              MainColor: "",
              ProductCategoryId: categoryId,
              SubCategoryId: String(item.SubCategoryId || subCategoryId),
              ImageFileId: "0",
            },
          })),
        );
      } else if (fieldId === "product-materials") {
        const items = await new ProductMaterialsService(http).GetAll(
          Number(subCategoryId),
        );
        setRows(
          items.map((item: ProductMaterialItemDTO) => ({
            Id: item.Id,
            Title: item.Name,
            IsActive: item.IsActive,
            Raw: {
              Id: item.Id,
              Name: item.Name,
              Code: "",
              MainColor: "",
              ProductCategoryId: categoryId,
              SubCategoryId: String(item.SubCategoryId || subCategoryId),
              ImageFileId: "0",
            },
          })),
        );
      } else if (fieldId === "product-types") {
        const items = await new ProductTypesService(http).GetAll(
          Number(subCategoryId),
        );
        setRows(
          items.map((item: ProductTypeItemDTO) => ({
            Id: item.Id,
            Title: item.Name,
            IsActive: item.IsActive,
            Raw: {
              Id: item.Id,
              Name: item.Name,
              Code: "",
              MainColor: "",
              ProductCategoryId: categoryId,
              SubCategoryId: String(item.SubCategoryId || subCategoryId),
              ImageFileId: "0",
            },
          })),
        );
      }
    } catch (loadError) {
      setRows([]);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری مقادیر ناموفق بود.",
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

      await loadRows();
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [fieldId, categoryId, subCategoryId, canLoadList]);

  const handleCreate = async (values: AttributeValueFormState) => {
    const http = new HttpClient();
    let result;

    if (fieldId === "product-colors") {
      result = await new ProductColorsService(http).Create({
        Name: values.Name,
        MainColor: Number(values.MainColor),
      });
    } else if (fieldId === "product-sizeunits") {
      result = await new ProductSizeUnitsService(http).Create({
        Name: values.Name,
      });
    } else if (fieldId === "product-maincategories") {
      result = await new ProductMainCategoriesService(http).Create({
        Name: values.Name,
        Code: values.Code,
        ImageFileId: Number(values.ImageFileId || 0),
      });
    } else if (fieldId === "product-subcategories") {
      result = await new ProductSubCategoriesService(http).Create({
        Name: values.Name,
        Code: values.Code,
        ImageFileId: Number(values.ImageFileId || 0),
        ProductCategoryId: Number(values.ProductCategoryId),
      });
    } else if (fieldId === "product-brands") {
      result = await new ProductBrandsService(http).Create({
        Name: values.Name,
        SubCategoryId: Number(values.SubCategoryId),
      });
    } else if (fieldId === "product-materials") {
      result = await new ProductMaterialsService(http).Create({
        Name: values.Name,
        SubCategoryId: Number(values.SubCategoryId),
      });
    } else {
      result = await new ProductTypesService(http).Create({
        Name: values.Name,
        SubCategoryId: Number(values.SubCategoryId),
      });
    }

    if (!result.Success) {
      return result.Message;
    }

    setStatusMessage(result.Message);
    setIsCreateOpen(false);
    await loadRows();
    await refreshFilterLists();
    return null;
  };

  const handleUpdate = async (values: AttributeValueFormState) => {
    if (!editingRow) {
      return "مورد ویرایش یافت نشد.";
    }

    if (fieldId === "product-maincategories") {
      return "ویرایش دسته اصلی در حال حاضر پشتیبانی نمی‌شود.";
    }

    const http = new HttpClient();
    let result;

    if (fieldId === "product-colors") {
      result = await new ProductColorsService(http).Update({
        Id: editingRow.Id,
        Name: values.Name,
        MainColor: Number(values.MainColor),
      });
    } else if (fieldId === "product-sizeunits") {
      result = await new ProductSizeUnitsService(http).Update({
        Id: editingRow.Id,
        Name: values.Name,
      });
    } else if (fieldId === "product-subcategories") {
      result = await new ProductSubCategoriesService(http).Update({
        Id: editingRow.Id,
        Name: values.Name,
        Code: values.Code,
        ImageFileId: Number(values.ImageFileId || 0),
        ProductCategoryId: Number(values.ProductCategoryId),
      });
    } else if (fieldId === "product-brands") {
      result = await new ProductBrandsService(http).Update({
        Id: editingRow.Id,
        Name: values.Name,
      });
    } else if (fieldId === "product-materials") {
      result = await new ProductMaterialsService(http).Update({
        Id: editingRow.Id,
        Name: values.Name,
      });
    } else {
      result = await new ProductTypesService(http).Update({
        Id: editingRow.Id,
        Name: values.Name,
      });
    }

    if (!result.Success) {
      return result.Message;
    }

    setStatusMessage(result.Message);
    setEditingRow(null);
    await loadRows();
    await refreshFilterLists();
    return null;
  };

  const handleRequestToggleStatus = (row: TableRow) => {
    setStatusMessage(null);
    setStatusFeedback(null);
    setStatusTargetRow(row);
  };

  const handleConfirmToggleStatus = async () => {
    if (!statusTargetRow) {
      return;
    }

    setIsStatusSubmitting(true);
    setStatusFeedback(null);
    setStatusMessage(null);

    const result = await changeRowStatus(fieldId, statusTargetRow);

    setIsStatusSubmitting(false);

    if (!result.Success) {
      setStatusFeedback(result.Message);
      return;
    }

    setStatusTargetRow(null);
    setStatusMessage(result.Message);
    await loadRows();
    await refreshFilterLists();
  };

  const handleRequestDelete = (row: TableRow) => {
    setStatusMessage(null);
    setDeleteFeedback(null);
    setDeletingRow(row);
  };

  const handleConfirmDelete = async () => {
    if (!deletingRow) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);
    setStatusMessage(null);

    const result = await deleteRow(fieldId, deletingRow);

    setIsDeleting(false);

    if (!result.Success) {
      setDeleteFeedback(result.Message);
      return;
    }

    setDeletingRow(null);
    setStatusMessage(result.Message);
    await loadRows();
    await refreshFilterLists();
  };

  const extraColumnTitle =
    fieldId === "product-colors"
      ? "رنگ اصلی"
      : fieldId === "product-maincategories" ||
          fieldId === "product-subcategories"
        ? "کد"
        : null;

  const showParentColumn = fieldId === "product-subcategories";
  const columnCount =
    4 + (extraColumnTitle ? 1 : 0) + (showParentColumn ? 1 : 0);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <label className="block w-full text-sm font-bold text-foreground lg:max-w-md">
            انتخاب فیلد اطلاعات پایه
            <select
              value={fieldId}
              onChange={(event) => {
                setFieldId(event.target.value as BaseInformationFieldId);
                setCategoryId("");
                setSubCategoryId("");
                setRows([]);
                setError(null);
                setStatusMessage(null);
                setStatusTargetRow(null);
                setStatusFeedback(null);
                setDeletingRow(null);
                setDeleteFeedback(null);
                setEditingRow(null);
              }}
              className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
            >
              {BaseInformationFields.map((field) => (
                <option key={field.Id} value={field.Id}>
                  {field.Label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            disabled={!canLoadList}
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto"
          >
            <Plus className="size-4" aria-hidden strokeWidth={2} />
            افزودن مقدار جدید
          </button>
        </div>

        {needsCategoryFilter ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-bold text-foreground">
              دسته اصلی کالا
              <select
                value={categoryId}
                onChange={(event) => {
                  setCategoryId(event.target.value);
                  setSubCategoryId("");
                }}
                className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
              >
                <option value="">انتخاب دسته اصلی</option>
                {categories.map((category) => (
                  <option key={category.Id} value={category.Id}>
                    {toPersianDigits(category.Name)}
                  </option>
                ))}
              </select>
            </label>

            {needsSubCategoryFilter ? (
              <label className="block text-sm font-bold text-foreground">
                زیردسته کالا
                <select
                  value={subCategoryId}
                  onChange={(event) => setSubCategoryId(event.target.value)}
                  disabled={!categoryId}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-colors focus:border-brand focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="">انتخاب زیردسته</option>
                  {subCategories.map((item) => (
                    <option key={item.Id} value={item.Id}>
                      {toPersianDigits(item.Name)}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </div>
        ) : null}

        {statusMessage ? (
          <p className="mt-4 rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
            {statusMessage}
          </p>
        ) : null}

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        {!canLoadList ? (
          <p className="mt-4 rounded-xl bg-surface px-3 py-2 text-sm text-muted">
            برای مشاهده مقادیر، فیلترهای لازم را انتخاب کنید.
          </p>
        ) : null}

        <div className="mt-4 overflow-hidden rounded-2xl border border-border">
          <div className="-mx-px overflow-x-auto">
            <table className="min-w-[36rem] w-full text-xs">
              <thead className="bg-surface text-foreground">
                <tr className="border-b border-border">
                  <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                    ردیف
                  </th>
                  <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                    عنوان مقدار
                  </th>
                  {showParentColumn ? (
                    <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                      دسته والد
                    </th>
                  ) : null}
                  {extraColumnTitle ? (
                    <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                      {extraColumnTitle}
                    </th>
                  ) : null}
                  <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                    وضعیت
                  </th>
                  <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                    عملیات
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={columnCount}
                      className="px-4 py-10 text-center text-muted"
                    >
                      در حال بارگذاری...
                    </td>
                  </tr>
                ) : rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={columnCount}
                      className="px-4 py-10 text-center text-muted"
                    >
                      مقداری ثبت نشده است.
                    </td>
                  </tr>
                ) : (
                  rows.map((row, index) => (
                    <tr
                      key={row.Id}
                      className="border-b border-border last:border-b-0"
                    >
                      <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                        {toPersianDigits(index + 1)}
                      </td>
                      <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                        {toPersianDigits(row.Title || "—")}
                      </td>
                      {showParentColumn ? (
                        <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                          {toPersianDigits(row.ParentName || "—")}
                        </td>
                      ) : null}
                      {extraColumnTitle ? (
                        <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                          {toPersianDigits(row.Extra || "—")}
                        </td>
                      ) : null}
                      <td className="whitespace-nowrap px-2 py-2 sm:px-3">
                        <SwitchButton
                          checked={row.IsActive}
                          disabled={
                            isStatusSubmitting &&
                            statusTargetRow?.Id === row.Id
                          }
                          onChange={() => {
                            handleRequestToggleStatus(row);
                          }}
                        />
                      </td>
                      <td className="whitespace-nowrap px-2 py-2 sm:px-3">
                        <div className="inline-flex flex-wrap items-center gap-2">
                          {canEdit ? (
                            <button
                              type="button"
                              onClick={() => setEditingRow(row)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
                            >
                              <Pencil
                                className="size-3.5"
                                aria-hidden
                                strokeWidth={1.8}
                              />
                              ویرایش
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => {
                              handleRequestDelete(row);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                          >
                            <Trash2
                              className="size-3.5"
                              aria-hidden
                              strokeWidth={1.8}
                            />
                            حذف
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ConfirmBaseInformationStatusModal
        isOpen={statusTargetRow !== null}
        itemName={statusTargetRow?.Title ?? ""}
        nextIsActive={!(statusTargetRow?.IsActive ?? false)}
        isSubmitting={isStatusSubmitting}
        feedback={statusFeedback}
        onClose={() => {
          if (isStatusSubmitting) {
            return;
          }
          setStatusTargetRow(null);
          setStatusFeedback(null);
        }}
        onConfirm={() => {
          void handleConfirmToggleStatus();
        }}
      />

      <ConfirmDeleteModal
        isOpen={deletingRow !== null}
        title={`حذف ${fieldLabel}`}
        description={`آیا از حذف «${deletingRow ? toPersianDigits(deletingRow.Title) : ""}» مطمئن هستید؟ این عملیات قابل بازگشت نیست.`}
        isSubmitting={isDeleting}
        feedback={deleteFeedback}
        onClose={() => {
          if (isDeleting) {
            return;
          }
          setDeletingRow(null);
          setDeleteFeedback(null);
        }}
        onConfirm={() => {
          void handleConfirmDelete();
        }}
      />

      <AttributeValueModal
        isOpen={isCreateOpen}
        mode="create"
        fieldId={fieldId}
        fieldLabel={fieldLabel}
        initialValues={{
          ...emptyForm,
          ProductCategoryId: categoryId,
          SubCategoryId: subCategoryId,
        }}
        categories={categories}
        subCategories={subCategories}
        lockedCategoryId={
          fieldId === "product-subcategories" ? categoryId : undefined
        }
        lockedSubCategoryId={needsSubCategoryFilter ? subCategoryId : undefined}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreate}
      />

      <AttributeValueModal
        isOpen={editingRow !== null && canEdit}
        mode="edit"
        fieldId={fieldId}
        fieldLabel={fieldLabel}
        initialValues={
          editingRow
            ? {
                Name: editingRow.Raw.Name,
                Code: editingRow.Raw.Code,
                MainColor: editingRow.Raw.MainColor,
                ProductCategoryId: editingRow.Raw.ProductCategoryId,
                SubCategoryId: editingRow.Raw.SubCategoryId,
                ImageFileId: editingRow.Raw.ImageFileId,
              }
            : emptyForm
        }
        categories={categories}
        subCategories={subCategories}
        lockedCategoryId={
          fieldId === "product-subcategories" ? categoryId : undefined
        }
        lockedSubCategoryId={needsSubCategoryFilter ? subCategoryId : undefined}
        onClose={() => setEditingRow(null)}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
