import { ICartRepository } from "@/Application/Repos/Cart/Interface/ICartRepository";
import { CreateCartItemRequest } from "@/Application/Repos/Cart/Models/Requests/CreateCartItemRequest";
import { CreateCartItemNeedyPersonRequest } from "@/Application/Repos/Cart/Models/Requests/CreateCartItemNeedyPersonRequest";
import { GetCartItemNeedyPeopleRequest } from "@/Application/Repos/Cart/Models/Requests/GetCartItemNeedyPeopleRequest";
import { UpdateCartItemNeedyPersonRequest } from "@/Application/Repos/Cart/Models/Requests/UpdateCartItemNeedyPersonRequest";
import { ValidateSingleCartItemRequest } from "@/Application/Repos/Cart/Models/Requests/ValidateSingleCartItemRequest";
import { ClearCartResponse } from "@/Application/Repos/Cart/Models/Responses/ClearCartResponse";
import { CreateCartItemNeedyPersonResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartItemNeedyPersonResponse";
import { CreateCartItemResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartItemResponse";
import { CreateCartResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartResponse";
import { GetCartBillResponse } from "@/Application/Repos/Cart/Models/Responses/GetCartBillResponse";
import { GetCartItemNeedyPeopleResponse } from "@/Application/Repos/Cart/Models/Responses/GetCartItemNeedyPeopleResponse";
import { GetCartResponse } from "@/Application/Repos/Cart/Models/Responses/GetCartResponse";
import { GetProductsCountByProvidersResponse } from "@/Application/Repos/Cart/Models/Responses/GetProductsCountByProvidersResponse";
import { DeleteCartItemNeedyPersonResponse } from "@/Application/Repos/Cart/Models/Responses/DeleteCartItemNeedyPersonResponse";
import { IncreaseCartItemByOneResponse } from "@/Application/Repos/Cart/Models/Responses/IncreaseCartItemByOneResponse";
import { ReduceCartItemByOneResponse } from "@/Application/Repos/Cart/Models/Responses/ReduceCartItemByOneResponse";
import { RemoveCartItemResponse } from "@/Application/Repos/Cart/Models/Responses/RemoveCartItemResponse";
import { UpdateCartItemNeedyPersonResponse } from "@/Application/Repos/Cart/Models/Responses/UpdateCartItemNeedyPersonResponse";
import { ValidateCartResponse } from "@/Application/Repos/Cart/Models/Responses/ValidateCartResponse";
import { ValidateSingleCartItemResponse } from "@/Application/Repos/Cart/Models/Responses/ValidateSingleCartItemResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

function readData(payload: unknown): Record<string, unknown> {
  if (payload == null || typeof payload !== "object") {
    return {};
  }

  const record = payload as Record<string, unknown>;
  const data = record.data ?? record.Data;
  if (data != null && typeof data === "object") {
    return data as Record<string, unknown>;
  }

  return {};
}

function readErrors(data: Record<string, unknown>): string[] | null {
  const rawErrors = (data.errors ?? data.Errors) as
    | string[]
    | null
    | undefined;
  return Array.isArray(rawErrors) && rawErrors.length > 0
    ? rawErrors.map(String)
    : null;
}

export class CartRepository implements ICartRepository {
  constructor(private readonly _http: IHttpMethod) {}

  private parseJson = async (response: Response, fallback: string) => {
    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error(fallback);
    }

    if (!response.ok) {
      throw new Error(getApiErrorMessage(payload, fallback));
    }

    return readData(payload);
  };

  Create = async (): Promise<CreateCartResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Cart/create"), {
      method: "POST",
    });
    const data = await this.parseJson(response, "ایجاد سبد خرید ناموفق بود.");
    return { cartId: Number(data.cartId ?? data.CartId ?? 0) };
  };

  Get = async (): Promise<GetCartResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Cart"), {
      method: "GET",
    });
    const data = await this.parseJson(response, "دریافت سبد خرید ناموفق بود.");
    const rawItems = (data.items ?? data.Items) as unknown;
    const items = Array.isArray(rawItems)
      ? rawItems
          .filter((item): item is Record<string, unknown> => {
            return item != null && typeof item === "object";
          })
          .map((item) => {
            const rawNeedy = (item.needyPersonIds ?? item.NeedyPersonIds) as
              | unknown
              | undefined;
            const rawPeople = (item.needyPeople ??
              item.NeedyPeople ??
              item.cartItemNeedyPeople ??
              item.CartItemNeedyPeople) as unknown;
            const needyPersonIds = Array.isArray(rawNeedy)
              ? rawNeedy.map(Number).filter((id) => id > 0)
              : [];
            const needyPeople = Array.isArray(rawPeople)
              ? rawPeople
                  .filter((person): person is Record<string, unknown> => {
                    return person != null && typeof person === "object";
                  })
                  .map((person) => {
                    const genderRaw = person.genderName ?? person.GenderName;
                    const genderValue = Number(person.gender ?? person.Gender);
                    const genderName =
                      typeof genderRaw === "string" && genderRaw.trim()
                        ? genderRaw.trim()
                        : genderValue === 1
                          ? "مرد"
                          : genderValue === 2
                            ? "زن"
                            : "";
                    const linkId = Number(
                      person.cartItemNeedyPersonId ??
                        person.CartItemNeedyPersonId ??
                        0,
                    );

                    return {
                      cartItemNeedyPersonId: linkId > 0 ? linkId : null,
                      needyPersonId: Number(
                        person.needyPersonId ?? person.NeedyPersonId ?? 0,
                      ),
                      firstName: String(person.firstName ?? person.FirstName ?? ""),
                      lastName: String(person.lastName ?? person.LastName ?? ""),
                      nationalId: String(
                        person.nationalId ?? person.NationalId ?? "",
                      ),
                      genderName,
                      phoneNumber: String(
                        person.phoneNumber ?? person.PhoneNumber ?? "",
                      ),
                      provinceName: String(
                        person.provinceName ?? person.ProvinceName ?? "",
                      ),
                      cityName: String(person.cityName ?? person.CityName ?? ""),
                    };
                  })
                  .filter((person) => person.needyPersonId > 0)
              : needyPersonIds.map((needyPersonId) => ({
                  cartItemNeedyPersonId: null,
                  needyPersonId,
                  firstName: "",
                  lastName: "",
                  nationalId: "",
                  genderName: "",
                  phoneNumber: "",
                  provinceName: "",
                  cityName: "",
                }));

            return {
              itemId: Number(item.itemId ?? item.ItemId ?? 0),
              productId: Number(item.productId ?? item.ProductId ?? 0),
              providerId: Number(item.providerId ?? item.ProviderId ?? 0),
              colorId: Number(item.colorId ?? item.ColorId ?? 0),
              sizeUnitId: Number(item.sizeUnitId ?? item.SizeUnitId ?? 0),
              count: Number(item.count ?? item.Count ?? 0),
              needyPersonIds:
                needyPersonIds.length > 0
                  ? needyPersonIds
                  : needyPeople.map((person) => person.needyPersonId),
              needyPeople,
            };
          })
      : [];

    return {
      cartId: Number(data.cartId ?? data.CartId ?? 0),
      items,
    };
  };

  GetBill = async (): Promise<GetCartBillResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Cart/bill"), {
      method: "GET",
    });
    const data = await this.parseJson(
      response,
      "دریافت صورتحساب سبد خرید ناموفق بود.",
    );
    const rawProviders = (data.providers ?? data.Providers) as unknown;
    const providers = Array.isArray(rawProviders)
      ? rawProviders
          .filter((item): item is Record<string, unknown> => {
            return item != null && typeof item === "object";
          })
          .map((item) => ({
            providerId: Number(item.providerId ?? item.ProviderId ?? 0),
            providerName: String(item.providerName ?? item.ProviderName ?? ""),
            orderAmount: Number(item.orderAmount ?? item.OrderAmount ?? 0),
            walletBalance: Number(item.walletBalance ?? item.WalletBalance ?? 0),
            walletWithdrawableAmount: Number(
              item.walletWithdrawableAmount ??
                item.WalletWithdrawableAmount ??
                0,
            ),
            applicantPayableAmount: Number(
              item.applicantPayableAmount ?? item.ApplicantPayableAmount ?? 0,
            ),
            serviceCost: Number(item.serviceCost ?? item.ServiceCost ?? 0),
          }))
      : [];

    return {
      cartId: Number(data.cartId ?? data.CartId ?? 0),
      totalOrderAmount: Number(
        data.totalOrderAmount ?? data.TotalOrderAmount ?? 0,
      ),
      walletWithdrawableAmount: Number(
        data.walletWithdrawableAmount ?? data.WalletWithdrawableAmount ?? 0,
      ),
      applicantPayableAmount: Number(
        data.applicantPayableAmount ?? data.ApplicantPayableAmount ?? 0,
      ),
      totalServiceCost: Number(
        data.totalServiceCost ?? data.TotalServiceCost ?? 0,
      ),
      bankPayableAmount: Number(
        data.bankPayableAmount ?? data.BankPayableAmount ?? 0,
      ),
      providers,
    };
  };

  GetProductsCountByProviders =
    async (): Promise<GetProductsCountByProvidersResponse> => {
      const response = await this._http.Fetch(
        backendUrl("/api/Cart/products-count-by-providers"),
        {
          method: "GET",
        },
      );
      const data = await this.parseJson(
        response,
        "دریافت تعداد کالاهای سبد به تفکیک تأمین‌کننده ناموفق بود.",
      );
      const rawWallets = (data.providerDepositWallets ??
        data.ProviderDepositWallets) as unknown;
      const providerDepositWallets = Array.isArray(rawWallets)
        ? rawWallets
            .filter((item): item is Record<string, unknown> => {
              return item != null && typeof item === "object";
            })
            .map((item) => ({
              depositWalletId: Number(
                item.depositWalletId ?? item.DepositWalletId ?? 0,
              ),
              providerId: Number(item.providerId ?? item.ProviderId ?? 0),
              providerName: String(
                item.providerName ?? item.ProviderName ?? "",
              ),
              minProductCount: Number(
                item.minProductCount ?? item.MinProductCount ?? 0,
              ),
              cartProductCount: Number(
                item.cartProductCount ?? item.CartProductCount ?? 0,
              ),
            }))
        : [];

      return { providerDepositWallets };
    };

  CreateItem = async (
    request: CreateCartItemRequest,
  ): Promise<CreateCartItemResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Cart/items"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: request.productId,
        providerId: request.providerId,
        colorId: request.colorId,
        sizeUnitId: request.sizeUnitId,
        count: request.count,
      }),
    });
    const data = await this.parseJson(
      response,
      "افزودن آیتم به سبد خرید ناموفق بود.",
    );

    return {
      cartId: Number(data.cartId ?? data.CartId ?? 0),
      itemId: Number(data.itemId ?? data.ItemId ?? 0),
      productName: String(data.productName ?? data.ProductName ?? ""),
      productColor: String(data.productColor ?? data.ProductColor ?? ""),
      sizeName: String(data.sizeName ?? data.SizeName ?? ""),
      count: Number(data.count ?? data.Count ?? 0),
    };
  };

  Clear = async (): Promise<ClearCartResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Cart/clear"), {
      method: "DELETE",
    });
    const data = await this.parseJson(
      response,
      "خالی کردن سبد خرید ناموفق بود.",
    );
    return {
      cartId: Number(data.cartId ?? data.CartId ?? 0),
      clearedItemsCount: Number(
        data.clearedItemsCount ?? data.ClearedItemsCount ?? 0,
      ),
    };
  };

  IncreaseItem = async (
    cartItemId: number,
  ): Promise<IncreaseCartItemByOneResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Cart/items/${cartItemId}/increase`),
      { method: "POST" },
    );
    const data = await this.parseJson(
      response,
      "افزایش تعداد آیتم سبد ناموفق بود.",
    );
    return {
      cartId: Number(data.cartId ?? data.CartId ?? 0),
      itemId: Number(data.itemId ?? data.ItemId ?? cartItemId),
      count: Number(data.count ?? data.Count ?? 0),
    };
  };

  ReduceItem = async (
    cartItemId: number,
  ): Promise<ReduceCartItemByOneResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Cart/items/${cartItemId}/reduce`),
      { method: "POST" },
    );
    const data = await this.parseJson(
      response,
      "کاهش تعداد آیتم سبد ناموفق بود.",
    );
    return {
      cartId: Number(data.cartId ?? data.CartId ?? 0),
      itemId: Number(data.itemId ?? data.ItemId ?? cartItemId),
      count: Number(data.count ?? data.Count ?? 0),
      isRemoved: Boolean(data.isRemoved ?? data.IsRemoved ?? false),
    };
  };

  RemoveItem = async (cartItemId: number): Promise<RemoveCartItemResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Cart/items/${cartItemId}`),
      { method: "DELETE" },
    );
    const data = await this.parseJson(
      response,
      "حذف آیتم سبد خرید ناموفق بود.",
    );
    return {
      cartId: Number(data.cartId ?? data.CartId ?? 0),
      itemId: Number(data.itemId ?? data.ItemId ?? cartItemId),
    };
  };

  Validate = async (): Promise<ValidateCartResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Cart/validate"));
    const data = await this.parseJson(
      response,
      "اعتبارسنجی سبد خرید ناموفق بود.",
    );
    return {
      isValid: Boolean(data.isValid ?? data.IsValid),
      errors: readErrors(data),
    };
  };

  ValidateItem = async (
    request: ValidateSingleCartItemRequest,
  ): Promise<ValidateSingleCartItemResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/Cart/validate-item"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: request.productId,
          providerId: request.providerId,
          colorId: request.colorId,
          sizeUnitId: request.sizeUnitId,
          count: request.count,
        }),
      },
    );
    const data = await this.parseJson(
      response,
      "اعتبارسنجی آیتم سبد خرید ناموفق بود.",
    );
    return {
      isValid: Boolean(data.isValid ?? data.IsValid),
      errors: readErrors(data),
    };
  };

  GetItemNeedyPeople = async (
    request: GetCartItemNeedyPeopleRequest,
  ): Promise<GetCartItemNeedyPeopleResponse> => {
    const url = new URL(backendUrl("/api/cart/item-needy-people"));
    url.searchParams.set("cartItemId", String(request.cartItemId));

    const response = await this._http.Fetch(url.toString(), { method: "GET" });
    const data = await this.parseJson(
      response,
      "دریافت نیازمندان آیتم سبد ناموفق بود.",
    );
    const rawPeople = (data.needyPeople ?? data.NeedyPeople) as unknown;
    const needyPeople = Array.isArray(rawPeople)
      ? rawPeople
          .filter((person): person is Record<string, unknown> => {
            return person != null && typeof person === "object";
          })
          .map((person) => ({
            cartItemNeedyPersonId: Number(
              person.cartItemNeedyPersonId ?? person.CartItemNeedyPersonId ?? 0,
            ),
            needyPersonId: Number(
              person.needyPersonId ?? person.NeedyPersonId ?? 0,
            ),
            firstName: String(person.firstName ?? person.FirstName ?? ""),
            lastName: String(person.lastName ?? person.LastName ?? ""),
            nationalId: String(person.nationalId ?? person.NationalId ?? ""),
            gender: Number(
              person.gender ?? person.Gender ?? 0,
            ) as GetCartItemNeedyPeopleResponse["needyPeople"][number]["gender"],
            phoneNumber: String(person.phoneNumber ?? person.PhoneNumber ?? ""),
          }))
      : [];

    return {
      cartItemId: Number(data.cartItemId ?? data.CartItemId ?? request.cartItemId),
      assignedCount: Number(data.assignedCount ?? data.AssignedCount ?? 0),
      maxCount: Number(data.maxCount ?? data.MaxCount ?? 0),
      needyPeople,
    };
  };

  CreateItemNeedyPerson = async (
    request: CreateCartItemNeedyPersonRequest,
  ): Promise<CreateCartItemNeedyPersonResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/cart/item-needy-people"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cartItemId: request.cartItemId,
          needyPersonId: request.needyPersonId,
        }),
      },
    );
    const data = await this.parseJson(
      response,
      "افزودن نیازمند به آیتم سبد ناموفق بود.",
    );
    return {
      cartItemNeedyPersonId: Number(
        data.cartItemNeedyPersonId ?? data.CartItemNeedyPersonId ?? 0,
      ),
      cartItemId: Number(data.cartItemId ?? data.CartItemId ?? 0),
      needyPersonId: Number(data.needyPersonId ?? data.NeedyPersonId ?? 0),
      assignedCount: Number(data.assignedCount ?? data.AssignedCount ?? 0),
      maxCount: Number(data.maxCount ?? data.MaxCount ?? 0),
    };
  };

  UpdateItemNeedyPerson = async (
    request: UpdateCartItemNeedyPersonRequest,
  ): Promise<UpdateCartItemNeedyPersonResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/cart/item-needy-people"),
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cartItemNeedyPersonId: request.cartItemNeedyPersonId,
          needyPersonId: request.needyPersonId,
        }),
      },
    );
    const data = await this.parseJson(
      response,
      "ویرایش نیازمند آیتم سبد ناموفق بود.",
    );
    return {
      cartItemNeedyPersonId: Number(
        data.cartItemNeedyPersonId ?? data.CartItemNeedyPersonId ?? 0,
      ),
      cartItemId: Number(data.cartItemId ?? data.CartItemId ?? 0),
      needyPersonId: Number(data.needyPersonId ?? data.NeedyPersonId ?? 0),
      assignedCount: Number(data.assignedCount ?? data.AssignedCount ?? 0),
      maxCount: Number(data.maxCount ?? data.MaxCount ?? 0),
    };
  };

  DeleteItemNeedyPerson = async (
    cartItemNeedyPersonId: number,
  ): Promise<DeleteCartItemNeedyPersonResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/cart/item-needy-people/${cartItemNeedyPersonId}`),
      { method: "DELETE" },
    );
    const data = await this.parseJson(
      response,
      "حذف نیازمند از آیتم سبد ناموفق بود.",
    );
    return {
      cartItemId: Number(data.cartItemId ?? data.CartItemId ?? 0),
      deletedCartItemNeedyPersonId: Number(
        data.deletedCartItemNeedyPersonId ??
          data.DeletedCartItemNeedyPersonId ??
          cartItemNeedyPersonId,
      ),
      assignedCount: Number(data.assignedCount ?? data.AssignedCount ?? 0),
      maxCount: Number(data.maxCount ?? data.MaxCount ?? 0),
    };
  };
}
