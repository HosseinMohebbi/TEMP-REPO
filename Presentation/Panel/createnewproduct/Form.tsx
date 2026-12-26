"use client";

import {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { ProductBrandsService } from "@/Application/Attributes/Services/ProductBrandsService";
import { ProductMaterialsService } from "@/Application/Attributes/Services/ProductMaterialsService";
import { ProductSubCategoriesService } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import { ProductTypesService } from "@/Application/Attributes/Services/ProductTypesService";
import { ServiceCostCategoriesService } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import { ProductMainCategoriesService } from "@/Application/Products/Services/ProductMainCategoriesService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";

type OptionItem = {
  id: number;
  name: string;
};

type TypeOptionItem = OptionItem & {
  subCategoryId: number;
};

type FormProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
  showErrors?: boolean;
};

const audienceGroupOptions: OptionItem[] = [
  { id: ProductAudienceGroup.GENERAL, name: "عمومی" },
  { id: ProductAudienceGroup.MEN, name: "آقایان" },
  { id: ProductAudienceGroup.WOMEN, name: "بانوان" },
  { id: ProductAudienceGroup.KIDSANDBABY, name: "کودک و نوزاد" },
  { id: ProductAudienceGroup.TEENAGERS, name: "نوجوانان" },
];

const productUnitOptions: OptionItem[] = [
  { id: ProductUnit.HALF_DOZEN, name: "نیم دوجین" },
  { id: ProductUnit.PACK, name: "بسته" },
  { id: ProductUnit.PAIR, name: "جفت" },
  { id: ProductUnit.CARTON, name: "کارتن" },
];

const getScalarValue = (
  value: CreateProductFormDataValue | undefined,
): string | number => {
  if (value == null || typeof value === "object" || typeof value === "boolean") {
    return "";
  }

  return value;
};

const Form = ({ formData, setFormData, showErrors = false }: FormProps) => {
  const [mainCategoryOptions, setMainCategoryOptions] = useState<OptionItem[]>(
    [],
  );
  const [subCategoryOptions, setSubCategoryOptions] = useState<OptionItem[]>(
    [],
  );
  const [subCategoriesFor, setSubCategoriesFor] = useState<string | number>("");
  const [brandOptions, setBrandOptions] = useState<OptionItem[]>([]);
  const [brandsFor, setBrandsFor] = useState<string | number>("");
  const [materialOptions, setMaterialOptions] = useState<OptionItem[]>([]);
  const [materialsFor, setMaterialsFor] = useState<string | number>("");
  const [typeOptions, setTypeOptions] = useState<TypeOptionItem[]>([]);
  const [typesFor, setTypesFor] = useState<string | number>("");
  const [serviceCostCategoryOptions, setServiceCostCategoryOptions] = useState<
    OptionItem[]
  >([]);

  const mainCategoryId = getScalarValue(formData.MainCategoryId);
  const subCategoryId = getScalarValue(formData.SubCategoryId);

  const setFormDataWithCascade: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (action) => {
    setFormData((prev) => {
      let next = typeof action === "function" ? action(prev) : action;

      if (next.MainCategoryId !== prev.MainCategoryId) {
        next = {
          ...next,
          SubCategoryId: "",
          BrandId: "",
          MaterialId: "",
          SubCategoryTypeId: "",
          SubCategoryName: "",
          BrandName: "",
          SubCategoryTypeName: "",
        };
      }

      if (next.SubCategoryTypeId !== prev.SubCategoryTypeId) {
        const selectedTypeId = Number(getScalarValue(next.SubCategoryTypeId));
        const selectedType = typeOptions.find(
          (item) => item.id === selectedTypeId,
        );
        const derivedSubCategoryId = selectedType?.subCategoryId ?? "";
        const subCategoryName =
          subCategoryOptions.find((item) => item.id === derivedSubCategoryId)
            ?.name ?? "";
        const subCategoryChanged =
          String(derivedSubCategoryId) !==
          String(getScalarValue(prev.SubCategoryId));

        next = {
          ...next,
          SubCategoryId: derivedSubCategoryId,
          SubCategoryName: subCategoryName,
          SubCategoryTypeName: selectedType?.name ?? "",
          ...(subCategoryChanged
            ? {
                BrandId: "",
                MaterialId: "",
                BrandName: "",
              }
            : {}),
        };
      }

      if (next.BrandId !== prev.BrandId) {
        const selectedBrandId = Number(getScalarValue(next.BrandId));
        const brandName =
          brandOptions.find((item) => item.id === selectedBrandId)?.name ?? "";

        next = {
          ...next,
          BrandName: brandName,
        };
      }

      return next;
    });
  };

  useEffect(() => {
    let cancelled = false;
    const http = new HttpClient();

    const loadInitialOptions = async () => {
      try {
        const [categories, serviceCosts] = await Promise.all([
          new ProductMainCategoriesService(http).GetAll(true),
          new ServiceCostCategoriesService(http).GetAll(true),
        ]);

        if (cancelled) {
          return;
        }

        setMainCategoryOptions(
          categories.map((item) => ({ id: item.Id, name: item.Name })),
        );
        setServiceCostCategoryOptions(
          serviceCosts.map((item) => ({ id: item.Id, name: item.Name })),
        );
      } catch {
        if (!cancelled) {
          setMainCategoryOptions([]);
          setServiceCostCategoryOptions([]);
        }
      }
    };

    void loadInitialOptions();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (mainCategoryId === "" || mainCategoryId == null) {
      return;
    }

    let cancelled = false;

    const loadSubCategories = async () => {
      try {
        const items = await new ProductSubCategoriesService(
          new HttpClient(),
        ).GetAll(Number(mainCategoryId), true);

        if (!cancelled) {
          setSubCategoryOptions(
            items.map((item) => ({ id: item.Id, name: item.Name })),
          );
          setSubCategoriesFor(mainCategoryId);
        }
      } catch {
        if (!cancelled) {
          setSubCategoryOptions([]);
          setSubCategoriesFor(mainCategoryId);
        }
      }
    };

    void loadSubCategories();

    return () => {
      cancelled = true;
    };
  }, [mainCategoryId]);

  useEffect(() => {
    if (
      mainCategoryId === "" ||
      mainCategoryId == null ||
      subCategoriesFor !== mainCategoryId
    ) {
      return;
    }

    let cancelled = false;
    const http = new HttpClient();

    const loadTypesForMainCategory = async () => {
      try {
        const lists = await Promise.all(
          subCategoryOptions.map(async (subCategory) => {
            const types = await new ProductTypesService(http).GetAll(
              subCategory.id,
              true,
            );

            return types.map((item) => ({
              id: item.Id,
              name: item.Name,
              subCategoryId: item.SubCategoryId || subCategory.id,
            }));
          }),
        );

        if (!cancelled) {
          setTypeOptions(lists.flat());
          setTypesFor(mainCategoryId);
        }
      } catch {
        if (!cancelled) {
          setTypeOptions([]);
          setTypesFor(mainCategoryId);
        }
      }
    };

    void loadTypesForMainCategory();

    return () => {
      cancelled = true;
    };
  }, [mainCategoryId, subCategoriesFor, subCategoryOptions]);

  useEffect(() => {
    if (subCategoryId === "" || subCategoryId == null) {
      return;
    }

    let cancelled = false;
    const http = new HttpClient();

    const loadSubCategoryOptions = async () => {
      try {
        const [brands, materials] = await Promise.all([
          new ProductBrandsService(http).GetAll(Number(subCategoryId), true),
          new ProductMaterialsService(http).GetAll(Number(subCategoryId), true),
        ]);

        if (!cancelled) {
          setBrandOptions(
            brands.map((item) => ({ id: item.Id, name: item.Name })),
          );
          setBrandsFor(subCategoryId);
          setMaterialOptions(
            materials.map((item) => ({ id: item.Id, name: item.Name })),
          );
          setMaterialsFor(subCategoryId);
        }
      } catch {
        if (!cancelled) {
          setBrandOptions([]);
          setBrandsFor(subCategoryId);
          setMaterialOptions([]);
          setMaterialsFor(subCategoryId);
        }
      }
    };

    void loadSubCategoryOptions();

    return () => {
      cancelled = true;
    };
  }, [subCategoryId]);

  const visibleBrandOptions =
    brandsFor === subCategoryId ? brandOptions : [];
  const visibleMaterialOptions =
    materialsFor === subCategoryId ? materialOptions : [];
  const visibleTypeOptions =
    typesFor === mainCategoryId ? typeOptions : [];

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="grid grid-cols-1 gap-x-4 gap-y-4 md:grid-cols-2">
        <DropDownField
          label="دسته اصلی"
          name="MainCategoryId"
          placeholder="انتخاب کنید..."
          options={mainCategoryOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          validationMessage="دسته اصلی را انتخاب کنید"
        />
        {/*
        <DropDownField
          label="زیرگروه"
          name="SubCategoryId"
          placeholder="انتخاب کنید..."
          options={subCategoriesFor === mainCategoryId ? subCategoryOptions : []}
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          disabled={mainCategoryId === ""}
          validationMessage="زیرگروه را انتخاب کنید"
        />
        */}
        <DropDownField
          label="نوع"
          name="SubCategoryTypeId"
          placeholder="انتخاب کنید..."
          options={visibleTypeOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          disabled={mainCategoryId === ""}
          validationMessage="نوع کالا را انتخاب کنید"
        />
        <DropDownField
          label="گروه استفاده‌کننده"
          name="AudienceGroup"
          placeholder="انتخاب کنید..."
          options={audienceGroupOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          validationMessage="گروه استفاده‌کننده را انتخاب کنید"
        />
        <DropDownField
          label="واحد کالا"
          name="ProductUnit"
          placeholder="انتخاب کنید..."
          options={productUnitOptions}
          state={formData}
          required
          showError={showErrors}
          validationMessage="واحد کالا را انتخاب کنید"
          setter={setFormDataWithCascade}
        />
        <DropDownField
          label="برند"
          name="BrandId"
          placeholder="انتخاب کنید..."
          options={visibleBrandOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          disabled={subCategoryId === ""}
          validationMessage="برند را انتخاب کنید"
        />
        <InputField
          label="مدل"
          name="Model"
          placeholder="مدل کالا را وارد کنید"
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          validationMessage="مدل کالا را وارد کنید"
          validationFunction={(value) => String(value).trim().length > 0}
        />
        <DropDownField
          label="جنس"
          name="MaterialId"
          placeholder="انتخاب کنید..."
          options={visibleMaterialOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          disabled={subCategoryId === ""}
          validationMessage="جنس کالا را انتخاب کنید"
        />
      </div>

      <TextAreaField
        label="مشخصات فنی"
        name="Details"
        placeholder="وزن، ابعاد، جنس جزئی و هر نکته فنی..."
        state={formData}
        setter={setFormDataWithCascade}
        required
        showError={showErrors}
        validationMessage="مشخصات فنی را وارد کنید"
      />
      <TextAreaField
        label="توضیح کامل محصول برای فروشگاه"
        name="Description"
        placeholder="توضیحی که کاربر نهایی می‌بیند..."
        state={formData}
        setter={setFormDataWithCascade}
        required
        showError={showErrors}
        validationMessage="توضیح محصول را وارد کنید"
      />

      <div className="md:w-1/2">
        <DropDownField
          label="رده هزینه خدمات"
          name="ServiceCostCategoryId"
          placeholder="انتخاب کنید..."
          options={serviceCostCategoryOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          showError={showErrors}
          validationMessage="رده هزینه خدمات را انتخاب کنید"
        />
      </div>
    </div>
  );
};

export default Form;
