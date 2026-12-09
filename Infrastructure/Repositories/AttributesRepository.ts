import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { CreateCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateCategoryRequest";
import { CreateNewPriceForServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateNewPriceForServiceCostCategoryRequest";
import { CreateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductBrandRequest";
import { CreateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductColorRequest";
import { CreateProductMainCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMainCategoryRequest";
import { CreateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMaterialRequest";
import { CreateProductSizeUnitRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductSizeUnitRequest";
import { CreateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductSubCategoryRequest";
import { CreateProductTypeRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductTypeRequest";
import { CreateProductUnitRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductUnitRequest";
import { CreateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateServiceCostCategoryRequest";
import { GetServiceCostCategoryPriceListRequest } from "@/Application/Repos/Attributes/Models/Requests/GetServiceCostCategoryPriceListRequest";
import { UpdateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductBrandRequest";
import { UpdateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductColorRequest";
import { UpdateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductMaterialRequest";
import { UpdateProductSizeUnitRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductSizeUnitRequest";
import { UpdateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductSubCategoryRequest";
import { UpdateProductTypeRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductTypeRequest";
import { UpdateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateServiceCostCategoryRequest";
import { AddAllMaterialsToSubCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/AddAllMaterialsToSubCategoryResponse";
import { ChangeAttributeStatusResponse } from "@/Application/Repos/Attributes/Models/Responses/ChangeAttributeStatusResponse";
import { CreateCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateCategoryResponse";
import { CreateNewPriceForServiceCostCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateNewPriceForServiceCostCategoryResponse";
import { CreateProductMainCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductMainCategoryResponse";
import { CreateProductSizeUnitResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductSizeUnitResponse";
import { CreateProductSubCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductSubCategoryResponse";
import { CreateProductTypeResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductTypeResponse";
import { CreateProductUnitResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductUnitResponse";
import { HardDeleteAttributeResponse } from "@/Application/Repos/Attributes/Models/Responses/HardDeleteAttributeResponse";
import { GetCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCategoriesResponse";
import { GetProductBrandsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductBrandsResponse";
import { GetProductColorsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductColorsResponse";
import { GetProductMainCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMainCategoriesResponse";
import { GetProductMaterialsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMaterialsResponse";
import { GetProductSizeUnitsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSizeUnitsResponse";
import { GetProductSubCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSubCategoriesResponse";
import { GetProductTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductTypesResponse";
import { GetProductUnitsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductUnitsResponse";
import { GetProviderTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProviderTypesResponse";
import { GetServiceCostCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoriesResponse";
import { GetServiceCostCategoryPriceListResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoryPriceListResponse";
import { UpdateProductSizeUnitResponse } from "@/Application/Repos/Attributes/Models/Responses/UpdateProductSizeUnitResponse";
import { UpdateProductTypeResponse } from "@/Application/Repos/Attributes/Models/Responses/UpdateProductTypeResponse";
import { UpdateServiceCostCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/UpdateServiceCostCategoryResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class AttributesRepository implements IAttributesRepository {
  constructor(private readonly _http: IHttpMethod) {}

  private async readPayload<T>(
    response: Response,
    fallbackMessage: string,
  ): Promise<T> {
    const payload: ApiResponse<T> = await response.json();
    if (!response.ok) {
      throw new Error(payload.errors?.[0] ?? fallbackMessage);
    }
    return payload.data as T;
  }

  private withIsActive(path: string, isActive?: boolean): string {
    const url = new URL(backendUrl(path));
    if (isActive !== undefined) {
      url.searchParams.set("isActive", String(isActive));
    }
    return url.toString();
  }

  private async putStatus(
    path: string,
    fallbackMessage: string,
  ): Promise<ChangeAttributeStatusResponse> {
    const response = await this._http.Fetch(`${backendUrl(path)}`, {
      method: "PUT",
    });
    return this.readPayload(response, fallbackMessage);
  }

  private async deleteAttribute(
    path: string,
    fallbackMessage: string,
  ): Promise<HardDeleteAttributeResponse> {
    const response = await this._http.Fetch(`${backendUrl(path)}`, {
      method: "DELETE",
    });
    return this.readPayload(response, fallbackMessage);
  }

  GetCategories = async (
    isActive?: boolean,
  ): Promise<GetCategoriesResponse[]> => {
    const response = await this._http.Fetch(
      this.withIsActive("/api/Attributes/getcategories", isActive),
    );
    const payload: ApiResponse<GetCategoriesResponse[]> = await response.json();
    return payload.data ?? [];
  };

  CreateCategory = async (
    request: CreateCategoryRequest,
  ): Promise<CreateCategoryResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createcategory")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ثبت دسته‌بندی ناموفق بود.");
  };

  ActiveCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activecategory/${id}`,
      "فعال‌سازی دسته‌بندی ناموفق بود.",
    );
  };

  DeActiveCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactivecategory/${id}`,
      "غیرفعال‌سازی دسته‌بندی ناموفق بود.",
    );
  };

  DeleteCategory = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deletecategory/${id}`,
      "حذف دسته‌بندی ناموفق بود.",
    );
  };

  GetProductMainCategories = async (
    isActive?: boolean,
  ): Promise<GetProductMainCategoriesResponse[]> => {
    const response = await this._http.Fetch(
      this.withIsActive("/api/Attributes/getproductmaincategories", isActive),
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("دریافت دسته‌های اصلی کالا ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const rawData = record?.data ?? record?.Data ?? null;

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت دسته‌های اصلی کالا ناموفق بود."),
      );
    }

    const rawItems = Array.isArray(rawData) ? rawData : [];

    return rawItems.map((item) => {
      const row =
        item !== null && typeof item === "object"
          ? (item as Record<string, unknown>)
          : {};

      return {
        id: Number(row.id ?? row.Id ?? 0),
        name: String(row.name ?? row.Name ?? ""),
        code: String(row.code ?? row.Code ?? ""),
        imageFileId:
          row.imageFileId != null || row.ImageFileId != null
            ? Number(row.imageFileId ?? row.ImageFileId)
            : null,
        isActive: Boolean(row.isActive ?? row.IsActive ?? true),
      };
    });
  };

  CreateProductMainCategory = async (
    request: CreateProductMainCategoryRequest,
  ): Promise<CreateProductMainCategoryResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductmaincategory")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ثبت دسته اصلی کالا ناموفق بود.");
  };

  ActiveProductMainCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproductmaincategory/${id}`,
      "فعال‌سازی دسته اصلی کالا ناموفق بود.",
    );
  };

  DeActiveProductMainCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproductmaincategory/${id}`,
      "غیرفعال‌سازی دسته اصلی کالا ناموفق بود.",
    );
  };

  DeleteProductMainCategory = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproductmaincategory/${id}`,
      "حذف دسته اصلی کالا ناموفق بود.",
    );
  };

  GetProductUnits = async (
    isActive?: boolean,
  ): Promise<GetProductUnitsResponse[]> => {
    const response = await this._http.Fetch(
      this.withIsActive("/api/Attributes/getproductunits", isActive),
    );
    return (
      (await this.readPayload(response, "دریافت واحدهای کالا ناموفق بود.")) ??
      []
    );
  };

  CreateProductUnit = async (
    request: CreateProductUnitRequest,
  ): Promise<CreateProductUnitResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductunit")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ثبت واحد کالا ناموفق بود.");
  };

  ActiveProductUnit = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproductunit/${id}`,
      "فعال‌سازی واحد کالا ناموفق بود.",
    );
  };

  DeActiveProductUnit = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproductunit/${id}`,
      "غیرفعال‌سازی واحد کالا ناموفق بود.",
    );
  };

  DeleteProductUnit = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproductunit/${id}`,
      "حذف واحد کالا ناموفق بود.",
    );
  };

  GetProviderTypes = async (): Promise<GetProviderTypesResponse[]> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/getprovidertypes")}`,
    );
    const payload: ApiResponse<GetProviderTypesResponse[]> =
      await response.json();
    return payload.data ?? [];
  };

  GetProductColors = async (
    isActive?: boolean,
  ): Promise<GetProductColorsResponse[]> => {
    const response = await this._http.Fetch(
      this.withIsActive("/api/Attributes/getproductcolors", isActive),
    );
    return (await this.readPayload(response, "دریافت رنگ‌ها ناموفق بود.")) ?? [];
  };

  CreateProductColor = async (
    request: CreateProductColorRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductcolor")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ثبت رنگ ناموفق بود.");
  };

  UpdateProductColor = async (
    id: number,
    request: UpdateProductColorRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateproductcolor/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ویرایش رنگ ناموفق بود.");
  };

  ActiveProductColor = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproductcolor/${id}`,
      "فعال‌سازی رنگ ناموفق بود.",
    );
  };

  DeActiveProductColor = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproductcolor/${id}`,
      "غیرفعال‌سازی رنگ ناموفق بود.",
    );
  };

  DeleteProductColor = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproductcolor/${id}`,
      "حذف رنگ ناموفق بود.",
    );
  };

  GetProductSizeUnits = async (
    isActive?: boolean,
  ): Promise<GetProductSizeUnitsResponse[]> => {
    const response = await this._http.Fetch(
      this.withIsActive("/api/Attributes/getproductsizeunits", isActive),
    );
    return (
      (await this.readPayload(
        response,
        "دریافت سایزهای کالا ناموفق بود.",
      )) ?? []
    );
  };

  CreateProductSizeUnit = async (
    request: CreateProductSizeUnitRequest,
  ): Promise<CreateProductSizeUnitResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductsizeunit")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ثبت سایز کالا ناموفق بود.");
  };

  UpdateProductSizeUnit = async (
    id: number,
    request: UpdateProductSizeUnitRequest,
  ): Promise<UpdateProductSizeUnitResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateproductsizeunit/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ویرایش سایز کالا ناموفق بود.");
  };

  ActiveProductSizeUnit = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproductsizeunit/${id}`,
      "فعال‌سازی سایز ناموفق بود.",
    );
  };

  DeActiveProductSizeUnit = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproductsizeunit/${id}`,
      "غیرفعال‌سازی سایز ناموفق بود.",
    );
  };

  DeleteProductSizeUnit = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproductsizeunit/${id}`,
      "حذف سایز ناموفق بود.",
    );
  };

  GetProductTypes = async (
    subCategoryId: number,
    isActive?: boolean,
  ): Promise<GetProductTypesResponse[]> => {
    const response = await this._http.Fetch(
      this.withIsActive(
        `/api/Attributes/getproducttypes/${subCategoryId}`,
        isActive,
      ),
    );
    return (
      (await this.readPayload(
        response,
        "دریافت انواع محصول ناموفق بود.",
      )) ?? []
    );
  };

  CreateProductType = async (
    request: CreateProductTypeRequest,
  ): Promise<CreateProductTypeResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproducttype")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ثبت نوع محصول ناموفق بود.");
  };

  UpdateProductType = async (
    id: number,
    request: UpdateProductTypeRequest,
  ): Promise<UpdateProductTypeResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateproducttype/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ویرایش نوع محصول ناموفق بود.");
  };

  ActiveProductType = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproducttype/${id}`,
      "فعال‌سازی نوع محصول ناموفق بود.",
    );
  };

  DeActiveProductType = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproducttype/${id}`,
      "غیرفعال‌سازی نوع محصول ناموفق بود.",
    );
  };

  DeleteProductType = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproducttype/${id}`,
      "حذف نوع محصول ناموفق بود.",
    );
  };

  GetProductSubCategories = async (
    productCategoryId?: number,
    isActive?: boolean,
  ): Promise<GetProductSubCategoriesResponse[]> => {
    const url = new URL(
      `${backendUrl("/api/Attributes/getproductsubcategories")}`,
    );
    if (productCategoryId != null) {
      url.searchParams.set("ProductCategoryId", String(productCategoryId));
    }
    if (isActive !== undefined) {
      url.searchParams.set("isActive", String(isActive));
    }
    const response = await this._http.Fetch(url.toString());

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("دریافت زیردسته‌ها ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const rawData = record?.data ?? record?.Data ?? null;

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت زیردسته‌ها ناموفق بود."),
      );
    }

    const rawItems = Array.isArray(rawData) ? rawData : [];

    return rawItems.map((item) => {
      const row =
        item !== null && typeof item === "object"
          ? (item as Record<string, unknown>)
          : {};

      return {
        id: Number(row.id ?? row.Id ?? 0),
        name: String(row.name ?? row.Name ?? ""),
        code: String(row.code ?? row.Code ?? ""),
        imageFileId:
          row.imageFileId != null || row.ImageFileId != null
            ? Number(row.imageFileId ?? row.ImageFileId)
            : null,
        parentId: Number(row.parentId ?? row.ParentId ?? 0),
        parentName: String(row.parentName ?? row.ParentName ?? ""),
        isActive: Boolean(row.isActive ?? row.IsActive ?? true),
      };
    });
  };

  CreateProductSubCategory = async (
    request: CreateProductSubCategoryRequest,
  ): Promise<CreateProductSubCategoryResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductsubcategory")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSubCategoryName: request.productSubCategoryName,
          code: request.code,
          imageFileId: request.imageFileId,
          productCategoryId: request.productCategoryId,
          importAllMaterials: request.importAllMaterials ?? false,
        }),
      },
    );
    return this.readPayload(response, "ثبت زیردسته ناموفق بود.");
  };

  UpdateProductSubCategory = async (
    id: number,
    request: UpdateProductSubCategoryRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateproductsubcategory/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ویرایش زیردسته ناموفق بود.");
  };

  ActiveProductSubCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproductsubcategory/${id}`,
      "فعال‌سازی زیردسته ناموفق بود.",
    );
  };

  DeActiveProductSubCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproductsubcategory/${id}`,
      "غیرفعال‌سازی زیردسته ناموفق بود.",
    );
  };

  DeleteProductSubCategory = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproductsubcategory/${id}`,
      "حذف زیردسته ناموفق بود.",
    );
  };

  GetProductBrands = async (
    subCategoryId: number,
    isActive?: boolean,
  ): Promise<GetProductBrandsResponse[]> => {
    const url = new URL(`${backendUrl("/api/Attributes/getproductbrands")}`);
    url.searchParams.set("SubCategoryId", String(subCategoryId));
    if (isActive !== undefined) {
      url.searchParams.set("isActive", String(isActive));
    }
    const response = await this._http.Fetch(url.toString());
    return (await this.readPayload(response, "دریافت برندها ناموفق بود.")) ?? [];
  };

  CreateProductBrand = async (
    request: CreateProductBrandRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductbrand")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ثبت برند ناموفق بود.");
  };

  UpdateProductBrand = async (
    id: number,
    request: UpdateProductBrandRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateproductbrand/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ویرایش برند ناموفق بود.");
  };

  ActiveProductBrand = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproductbrand/${id}`,
      "فعال‌سازی برند ناموفق بود.",
    );
  };

  DeActiveProductBrand = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproductbrand/${id}`,
      "غیرفعال‌سازی برند ناموفق بود.",
    );
  };

  DeleteProductBrand = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproductbrand/${id}`,
      "حذف برند ناموفق بود.",
    );
  };

  GetProductMaterials = async (
    subCategoryId: number,
    isActive?: boolean,
  ): Promise<GetProductMaterialsResponse[]> => {
    const url = new URL(`${backendUrl("/api/Attributes/getproductmaterials")}`);
    url.searchParams.set("SubCategoryId", String(subCategoryId));
    if (isActive !== undefined) {
      url.searchParams.set("isActive", String(isActive));
    }
    const response = await this._http.Fetch(url.toString());
    return (
      (await this.readPayload(response, "دریافت مواد ناموفق بود.")) ?? []
    );
  };

  CreateProductMaterial = async (
    request: CreateProductMaterialRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductmaterial")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ثبت ماده ناموفق بود.");
  };

  UpdateProductMaterial = async (
    id: number,
    request: UpdateProductMaterialRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateproductmaterial/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ویرایش ماده ناموفق بود.");
  };

  AddAllMaterialsToSubCategory = async (
    subCategoryId: number,
  ): Promise<AddAllMaterialsToSubCategoryResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(
        `/api/Attributes/addallmaterialstosubcategory/${subCategoryId}`,
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      },
    );
    return this.readPayload(
      response,
      "افزودن تمام جنس‌ها به زیردسته ناموفق بود.",
    );
  };

  ActiveProductMaterial = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeproductmaterial/${id}`,
      "فعال‌سازی جنس ناموفق بود.",
    );
  };

  DeActiveProductMaterial = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveproductmaterial/${id}`,
      "غیرفعال‌سازی جنس ناموفق بود.",
    );
  };

  DeleteProductMaterial = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteproductmaterial/${id}`,
      "حذف جنس ناموفق بود.",
    );
  };

  GetServiceCostCategories = async (
    isActive?: boolean,
  ): Promise<GetServiceCostCategoriesResponse[]> => {
    const response = await this._http.Fetch(
      this.withIsActive("/api/Attributes/getservicecostcategories", isActive),
    );
    return (
      (await this.readPayload(
        response,
        "دریافت دسته‌های هزینه خدمات ناموفق بود.",
      )) ?? []
    );
  };

  CreateServiceCostCategory = async (
    request: CreateServiceCostCategoryRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createservicecostcategory")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ثبت دسته هزینه خدمات ناموفق بود.");
  };

  UpdateServiceCostCategory = async (
    id: number,
    request: UpdateServiceCostCategoryRequest,
  ): Promise<UpdateServiceCostCategoryResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateservicecostcategory/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    return this.readPayload(response, "ویرایش تعرفه خدمات ناموفق بود.");
  };

  CreateNewPriceForServiceCostCategory = async (
    id: number,
    request: CreateNewPriceForServiceCostCategoryRequest,
  ): Promise<CreateNewPriceForServiceCostCategoryResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/createnewpriceforservicecostcategory/${id}`)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateNewPriceForServiceCostCategoryResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "ثبت هزینه جدید برای تعرفه خدمات ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetServiceCostCategoryPriceList = async (
    request: GetServiceCostCategoryPriceListRequest,
  ): Promise<GetServiceCostCategoryPriceListResponse> => {
    const url = new URL(
      backendUrl("/api/Attributes/getservicecostcategorypricelist"),
    );
    url.searchParams.set(
      "ServiceCostCategoryId",
      String(request.serviceCostCategoryId),
    );

    const response = await this._http.Fetch(url.toString());
    return (
      (await this.readPayload(
        response,
        "دریافت سوابق تعرفه خدمات ناموفق بود.",
      )) ?? {
        serviceCostCategoryId: request.serviceCostCategoryId,
        serviceCostCategoryName: "",
        prices: [],
      }
    );
  };

  ActiveServiceCostCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeservicecostcategory/${id}`,
      "فعال‌سازی تعرفه خدمات ناموفق بود.",
    );
  };

  DeActiveServiceCostCategory = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveservicecostcategory/${id}`,
      "غیرفعال‌سازی تعرفه خدمات ناموفق بود.",
    );
  };

  DeleteServiceCostCategory = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteservicecostcategory/${id}`,
      "حذف تعرفه خدمات ناموفق بود.",
    );
  };

  ActiveServiceCostCategoryCost = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/activeservicecostcategorycost/${id}`,
      "فعال‌سازی قیمت تعرفه خدمات ناموفق بود.",
    );
  };

  DeActiveServiceCostCategoryCost = async (
    id: number,
  ): Promise<ChangeAttributeStatusResponse> => {
    return this.putStatus(
      `/api/Attributes/deactiveservicecostcategorycost/${id}`,
      "غیرفعال‌سازی قیمت تعرفه خدمات ناموفق بود.",
    );
  };

  DeleteServiceCostCategoryCost = async (
    id: number,
  ): Promise<HardDeleteAttributeResponse> => {
    return this.deleteAttribute(
      `/api/Attributes/deleteservicecostcategorycost/${id}`,
      "حذف قیمت تعرفه خدمات ناموفق بود.",
    );
  };
}
