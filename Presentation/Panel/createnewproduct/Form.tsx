"use client";

import {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { ProductBrandsService } from "@/Application/Attributes/Services/ProductBrandsService";
import { ProductColorsService } from "@/Application/Attributes/Services/ProductColorsService";
import { ProductMaterialsService } from "@/Application/Attributes/Services/ProductMaterialsService";
import { ProductSubCategoriesService } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import { ProductTypesService } from "@/Application/Attributes/Services/ProductTypesService";
import { ServiceCostCategoriesService } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductSizeUnit } from "@/Application/Domain/Enums/ProductSizeUnit";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import { ProductMainCategoriesService } from "@/Application/Products/Services/ProductMainCategoriesService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import MultiSelectDropDown from "@/Presentation/Panel/ui/MultiSelectDropDown";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";

type OptionItem = {
  id: number;
  name: string;
};

type FormProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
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

const sizeOptions: OptionItem[] = [
  { id: ProductSizeUnit.XS, name: "XS" },
  { id: ProductSizeUnit.S, name: "S" },
  { id: ProductSizeUnit.M, name: "M" },
  { id: ProductSizeUnit.L, name: "L" },
  { id: ProductSizeUnit.XL, name: "XL" },
  { id: ProductSizeUnit.XXL, name: "XXL" },
  { id: ProductSizeUnit.XXXL, name: "XXXL" },
  { id: ProductSizeUnit.Size24, name: "24" },
  { id: ProductSizeUnit.Size26, name: "26" },
  { id: ProductSizeUnit.Size28, name: "28" },
  { id: ProductSizeUnit.Size30, name: "30" },
  { id: ProductSizeUnit.Size32, name: "32" },
  { id: ProductSizeUnit.Size34, name: "34" },
  { id: ProductSizeUnit.Size36, name: "36" },
  { id: ProductSizeUnit.Size38, name: "38" },
  { id: ProductSizeUnit.Size40, name: "40" },
  { id: ProductSizeUnit.Size42, name: "42" },
  { id: ProductSizeUnit.Size44, name: "44" },
  { id: ProductSizeUnit.Size46, name: "46" },
  { id: ProductSizeUnit.Size48, name: "48" },
  { id: ProductSizeUnit.Size50, name: "50" },
  { id: ProductSizeUnit.Size52, name: "52" },
];

const getScalarValue = (
  value: CreateProductFormDataValue | undefined,
): string | number => {
  if (
    value == null ||
    typeof value === "boolean" ||
    typeof value === "object"
  ) {
    return "";
  }

  return value;
};

const Form = ({ formData, setFormData }: FormProps) => {
  const [mainCategoryOptions, setMainCategoryOptions] = useState<OptionItem[]>(
    [],
  );
  const [subCategoryOptions, setSubCategoryOptions] = useState<OptionItem[]>(
    [],
  );
  const [subCategoriesFor, setSubCategoriesFor] = useState<string | number>("");
  const [colorOptions, setColorOptions] = useState<OptionItem[]>([]);
  const [brandOptions, setBrandOptions] = useState<OptionItem[]>([]);
  const [brandsFor, setBrandsFor] = useState<string | number>("");
  const [typeOptions, setTypeOptions] = useState<OptionItem[]>([]);
  const [typesFor, setTypesFor] = useState<string | number>("");
  const [materialOptions, setMaterialOptions] = useState<OptionItem[]>([]);
  const [materialsFor, setMaterialsFor] = useState<string | number>("");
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
          SubCategoryTypeId: "",
          BrandId: "",
          MaterialId: "",
          SubCategoryName: "",
          SubCategoryTypeName: "",
          BrandName: "",
        };
      }

      if (next.SubCategoryId !== prev.SubCategoryId) {
        const selectedSubCategoryId = Number(getScalarValue(next.SubCategoryId));
        const subCategoryName =
          subCategoryOptions.find((item) => item.id === selectedSubCategoryId)
            ?.name ?? "";

        next = {
          ...next,
          SubCategoryTypeId: "",
          BrandId: "",
          MaterialId: "",
          SubCategoryName: subCategoryName,
          SubCategoryTypeName: "",
          BrandName: "",
        };
      }

      if (next.SubCategoryTypeId !== prev.SubCategoryTypeId) {
        const selectedTypeId = Number(getScalarValue(next.SubCategoryTypeId));
        const typeName =
          typeOptions.find((item) => item.id === selectedTypeId)?.name ?? "";

        next = {
          ...next,
          SubCategoryTypeName: typeName,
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
        const [categories, colors, serviceCosts] = await Promise.all([
          new ProductMainCategoriesService(http).GetAll(true),
          new ProductColorsService(http).GetAll(true),
          new ServiceCostCategoriesService(http).GetAll(true),
        ]);

        if (cancelled) {
          return;
        }

        setMainCategoryOptions(
          categories.map((item) => ({ id: item.Id, name: item.Name })),
        );
        setColorOptions(
          colors.map((item) => ({ id: item.Id, name: item.Name })),
        );
        setServiceCostCategoryOptions(
          serviceCosts.map((item) => ({ id: item.Id, name: item.Name })),
        );
      } catch {
        if (!cancelled) {
          setMainCategoryOptions([]);
          setColorOptions([]);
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
    if (subCategoryId === "" || subCategoryId == null) {
      return;
    }

    let cancelled = false;
    const http = new HttpClient();

    const loadSubCategoryOptions = async () => {
      try {
        const [brands, materials, types] = await Promise.all([
          new ProductBrandsService(http).GetAll(Number(subCategoryId), true),
          new ProductMaterialsService(http).GetAll(Number(subCategoryId), true),
          new ProductTypesService(http).GetAll(Number(subCategoryId), true),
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
          setTypeOptions(
            types.map((item) => ({ id: item.Id, name: item.Name })),
          );
          setTypesFor(subCategoryId);
        }
      } catch {
        if (!cancelled) {
          setBrandOptions([]);
          setBrandsFor(subCategoryId);
          setMaterialOptions([]);
          setMaterialsFor(subCategoryId);
          setTypeOptions([]);
          setTypesFor(subCategoryId);
        }
      }
    };

    void loadSubCategoryOptions();

    return () => {
      cancelled = true;
    };
  }, [subCategoryId]);

  const visibleSubCategoryOptions =
    subCategoriesFor === mainCategoryId ? subCategoryOptions : [];
  const visibleBrandOptions =
    brandsFor === subCategoryId ? brandOptions : [];
  const visibleTypeOptions = typesFor === subCategoryId ? typeOptions : [];
  const visibleMaterialOptions =
    materialsFor === subCategoryId ? materialOptions : [];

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
          validationMessage="دسته اصلی را انتخاب کنید"
        />
        <DropDownField
          label="زیرگروه"
          name="SubCategoryId"
          placeholder="انتخاب کنید..."
          options={visibleSubCategoryOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          disabled={mainCategoryId === ""}
          validationMessage="زیرگروه را انتخاب کنید"
        />
        <DropDownField
          label="گروه استفاده‌کننده"
          name="AudienceGroup"
          placeholder="انتخاب کنید..."
          options={audienceGroupOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          validationMessage="گروه استفاده‌کننده را انتخاب کنید"
        />
        <DropDownField
          label="واحد کالا"
          name="ProductUnit"
          placeholder="انتخاب کنید..."
          options={productUnitOptions}
          state={formData}
          setter={setFormDataWithCascade}
        />
        <MultiSelectDropDown
          label="سایزها"
          name="SizeUnits"
          placeholder="انتخاب کنید..."
          options={sizeOptions}
          state={formData}
          setter={setFormDataWithCascade}
        />
        <MultiSelectDropDown
          label="رنگ / ترکیب رنگ"
          name="ColorIds"
          placeholder="انتخاب کنید..."
          options={colorOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          validationMessage="حداقل یک رنگ را انتخاب کنید"
        />
        <DropDownField
          label="برند"
          name="BrandId"
          placeholder="انتخاب کنید..."
          options={visibleBrandOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          disabled={subCategoryId === ""}
          validationMessage="برند را انتخاب کنید"
        />
        <DropDownField
          label="نوع"
          name="SubCategoryTypeId"
          placeholder="انتخاب کنید..."
          options={visibleTypeOptions}
          state={formData}
          setter={setFormDataWithCascade}
          required
          disabled={subCategoryId === ""}
          validationMessage="نوع زیردسته را انتخاب کنید"
        />
        <DropDownField
          label="جنس"
          name="MaterialId"
          placeholder="انتخاب کنید..."
          options={visibleMaterialOptions}
          state={formData}
          setter={setFormDataWithCascade}
          disabled={subCategoryId === ""}
        />
      </div>

      <TextAreaField
        label="مشخصات فنی"
        name="Details"
        placeholder="وزن، ابعاد، جنس جزئی و هر نکته فنی..."
        state={formData}
        setter={setFormDataWithCascade}
      />
      <TextAreaField
        label="توضیح کامل محصول برای فروشگاه"
        name="Description"
        placeholder="توضیحی که کاربر نهایی می‌بیند..."
        state={formData}
        setter={setFormDataWithCascade}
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
          validationMessage="رده هزینه خدمات را انتخاب کنید"
        />
      </div>
    </div>
  );
};

export default Form;
