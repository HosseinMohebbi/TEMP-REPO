"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import {
  BaseInformationFields,
  MainColorOptions,
  type BaseInformationFieldId,
} from "@/Application/Attributes/Constants/BaseInformationFields";
import { ChangeAttributeActiveStatusService } from "@/Application/Attributes/Services/ChangeAttributeActiveStatusService";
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
  ProductSubCategoriesService,
  type ProductSubCategoryItemDTO,
} from "@/Application/Attributes/Services/ProductSubCategoriesService";
import {
  ProductMainCategoriesService,
  type ProductMainCategoryItemDTO,
} from "@/Application/Products/Services/ProductMainCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DeletButtonForTable from "@/Presentation/Panel/ui/DeletButtonForTable";
import EditButtonForTable from "@/Presentation/Panel/ui/EditButtonForTable";
import SwitchButton from "@/Presentation/Panel/ui/SwitchButton";
import { ConfirmDeleteModal } from "@/Presentation/Panel/Stocks/ConfirmDeleteModal";
import {
  AttributeValueModal,
  type AttributeValueFormState,
} from "./AttributeValueModal";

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

export function BaseInformationPage() {
  const [fieldId, setFieldId] =
    useState<BaseInformationFieldId>("product-colors");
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
  const [togglingRowId, setTogglingRowId] = useState<number | null>(null);
  const [deletingRow, setDeletingRow] = useState<TableRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);

  const fieldLabel =
    BaseInformationFields.find((item) => item.Id === fieldId)?.Label ?? "";

  const needsCategoryFilter =
    fieldId === "product-subcategories" ||
    fieldId === "product-brands" ||
    fieldId === "product-materials";

  const needsSubCategoryFilter =
    fieldId === "product-brands" || fieldId === "product-materials";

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
    setCategoryId("");
    setSubCategoryId("");
    setRows([]);
    setError(null);
    setStatusMessage(null);
    setTogglingRowId(null);
    setDeletingRow(null);
    setDeleteFeedback(null);
  }, [fieldId]);

  useEffect(() => {
    if (!needsCategoryFilter || !categoryId) {
      setSubCategories([]);
      setSubCategoryId("");
      return;
    }

    let cancelled = false;

    const loadSubCategories = async () => {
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
    void loadRows();
  }, [fieldId, categoryId, subCategoryId, canLoadList]);

  const handleCreate = async (values: AttributeValueFormState) => {
    const http = new HttpClient();
    let result;

    if (fieldId === "product-colors") {
      result = await new ProductColorsService(http).Create({
        Name: values.Name,
        MainColor: Number(values.MainColor),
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
    } else {
      result = await new ProductMaterialsService(http).Create({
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
    } else {
      result = await new ProductMaterialsService(http).Update({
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
    return null;
  };

  const handleToggleStatus = async (row: TableRow) => {
    setTogglingRowId(row.Id);
    setStatusMessage(null);
    setError(null);

    const service = new ChangeAttributeActiveStatusService(new HttpClient());
    let result;

    if (fieldId === "product-colors") {
      result = row.IsActive
        ? await service.DeActiveProductColor(row.Id)
        : await service.ActiveProductColor(row.Id);
    } else if (fieldId === "product-maincategories") {
      result = row.IsActive
        ? await service.DeActiveProductMainCategory(row.Id)
        : await service.ActiveProductMainCategory(row.Id);
    } else if (fieldId === "product-subcategories") {
      result = row.IsActive
        ? await service.DeActiveProductSubCategory(row.Id)
        : await service.ActiveProductSubCategory(row.Id);
    } else if (fieldId === "product-brands") {
      result = row.IsActive
        ? await service.DeActiveProductBrand(row.Id)
        : await service.ActiveProductBrand(row.Id);
    } else {
      result = row.IsActive
        ? await service.DeActiveProductMaterial(row.Id)
        : await service.ActiveProductMaterial(row.Id);
    }

    setTogglingRowId(null);

    if (!result.Success) {
      setError(result.Message);
      return;
    }

    setStatusMessage(result.Message);
    setRows((prev) =>
      prev.map((item) =>
        item.Id === row.Id ? { ...item, IsActive: !item.IsActive } : item,
      ),
    );
  };

  const handleDelete = async () => {
    if (!deletingRow) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);
    setError(null);

    const service = new DeleteAttributeService(new HttpClient());
    const input = { Id: deletingRow.Id };
    let result;

    if (fieldId === "product-colors") {
      result = await service.DeleteProductColor(input);
    } else if (fieldId === "product-maincategories") {
      result = await service.DeleteProductMainCategory(input);
    } else if (fieldId === "product-subcategories") {
      result = await service.DeleteProductSubCategory(input);
    } else if (fieldId === "product-brands") {
      result = await service.DeleteProductBrand(input);
    } else {
      result = await service.DeleteProductMaterial(input);
    }

    setIsDeleting(false);

    if (!result.Success) {
      setDeleteFeedback(result.Message);
      return;
    }

    setStatusMessage(result.Message);
    setDeletingRow(null);
    setDeleteFeedback(null);
    await loadRows();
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
              onChange={(event) =>
                setFieldId(event.target.value as BaseInformationFieldId)
              }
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
            <table className="min-w-[40rem] w-full text-sm">
              <thead className="bg-surface text-foreground">
                <tr className="border-b border-border">
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    ردیف
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    عنوان مقدار
                  </th>
                  {showParentColumn ? (
                    <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                      دسته والد
                    </th>
                  ) : null}
                  {extraColumnTitle ? (
                    <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                      {extraColumnTitle}
                    </th>
                  ) : null}
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    عملیات
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    وضعیت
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
                      <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                        {toPersianDigits(index + 1)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                        {toPersianDigits(row.Title || "—")}
                      </td>
                      {showParentColumn ? (
                        <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                          {toPersianDigits(row.ParentName || "—")}
                        </td>
                      ) : null}
                      {extraColumnTitle ? (
                        <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                          {toPersianDigits(row.Extra || "—")}
                        </td>
                      ) : null}
                      <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                        <div className="inline-flex items-center gap-2">
                          {canEdit ? (
                            <EditButtonForTable
                              onClick={() => setEditingRow(row)}
                            />
                          ) : null}
                          <DeletButtonForTable
                            disabled={isDeleting && deletingRow?.Id === row.Id}
                            onClick={() => {
                              setDeleteFeedback(null);
                              setDeletingRow(row);
                            }}
                          />
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                        <SwitchButton
                          checked={row.IsActive}
                          disabled={togglingRowId === row.Id}
                          onChange={() => {
                            void handleToggleStatus(row);
                          }}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ConfirmDeleteModal
        isOpen={deletingRow !== null}
        title="حذف مقدار"
        description={`آیا از حذف «${deletingRow?.Title ?? ""}» مطمئن هستید؟`}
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
          void handleDelete();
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
