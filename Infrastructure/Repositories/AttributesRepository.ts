import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { CreateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductBrandRequest";
import { CreateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductColorRequest";
import { CreateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMaterialRequest";
import { CreateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductSubCategoryRequest";
import { CreateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateServiceCostCategoryRequest";
import { UpdateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductBrandRequest";
import { UpdateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductColorRequest";
import { UpdateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductMaterialRequest";
import { UpdateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductSubCategoryRequest";
import { UpdateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateServiceCostCategoryRequest";
import { GetCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCategoriesResponse";
import { GetProductBrandsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductBrandsResponse";
import { GetProductColorsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductColorsResponse";
import { GetProductMainCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMainCategoriesResponse";
import { GetProductMaterialsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMaterialsResponse";
import { GetProductSubCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSubCategoriesResponse";
import { GetProviderTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProviderTypesResponse";
import { GetServiceCostCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoriesResponse";
import { CreateNewPriceForServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateNewPriceForServiceCostCategoryRequest";
import { GetServiceCostCategoryPriceListRequest } from "@/Application/Repos/Attributes/Models/Requests/GetServiceCostCategoryPriceListRequest";
import { CreateNewPriceForServiceCostCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateNewPriceForServiceCostCategoryResponse";
import { GetServiceCostCategoryPriceListResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoryPriceListResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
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

  GetCategories = async (): Promise<GetCategoriesResponse[]> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/getcategories")}`,
    );
    const payload: ApiResponse<GetCategoriesResponse[]> = await response.json();
    return payload.data ?? [];
  };

  GetProductMainCategories = async (): Promise<
    GetProductMainCategoriesResponse[]
  > => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/getproductmaincategories")}`,
    );
    return (
      (await this.readPayload(
        response,
        "دریافت دسته‌های اصلی کالا ناموفق بود.",
      )) ?? []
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

  GetProductColors = async (): Promise<GetProductColorsResponse[]> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/getproductcolors")}`,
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

  GetProductSubCategories = async (
    productCategoryId?: number,
  ): Promise<GetProductSubCategoriesResponse[]> => {
    const url = new URL(
      `${backendUrl("/api/Attributes/getproductsubcategories")}`,
    );
    if (productCategoryId != null) {
      url.searchParams.set("ProductCategoryId", String(productCategoryId));
    }
    const response = await this._http.Fetch(url.toString());
    return (
      (await this.readPayload(response, "دریافت زیردسته‌ها ناموفق بود.")) ?? []
    );
  };

  CreateProductSubCategory = async (
    request: CreateProductSubCategoryRequest,
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/createproductsubcategory")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ثبت زیردسته ناموفق بود.");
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

  GetProductBrands = async (
    subCategoryId: number,
  ): Promise<GetProductBrandsResponse[]> => {
    const url = new URL(`${backendUrl("/api/Attributes/getproductbrands")}`);
    url.searchParams.set("SubCategoryId", String(subCategoryId));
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

  GetProductMaterials = async (
    subCategoryId: number,
  ): Promise<GetProductMaterialsResponse[]> => {
    const url = new URL(`${backendUrl("/api/Attributes/getproductmaterials")}`);
    url.searchParams.set("SubCategoryId", String(subCategoryId));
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

  GetServiceCostCategories = async (): Promise<
    GetServiceCostCategoriesResponse[]
  > => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Attributes/getservicecostcategories")}`,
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
  ): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Attributes/updateservicecostcategory/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    await this.readPayload(response, "ویرایش دسته هزینه خدمات ناموفق بود.");
  };

  GetServiceCostCategoryPriceList = async (
    request: GetServiceCostCategoryPriceListRequest,
  ): Promise<GetServiceCostCategoryPriceListResponse> => {
    const url = new URL(
      `${backendUrl("/api/Attributes/getservicecostcategorypricelist")}`,
    );
    url.searchParams.set(
      "ServiceCostCategoryId",
      String(request.serviceCostCategoryId),
    );

    const response = await this._http.Fetch(url.toString());
    return await this.readPayload<GetServiceCostCategoryPriceListResponse>(
      response,
      "دریافت لیست قیمت دسته هزینه خدمات ناموفق بود.",
    );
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
      throw new Error(payload.errors?.[0] ?? "ثبت قیمت جدید ناموفق بود.");
    }

    return payload.data;
  };
}
