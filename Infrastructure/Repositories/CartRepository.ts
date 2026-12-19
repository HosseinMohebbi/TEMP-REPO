import { ICartRepository } from "@/Application/Repos/Cart/Interface/ICartRepository";
import { CreateCartItemRequest } from "@/Application/Repos/Cart/Models/Requests/CreateCartItemRequest";
import { CreateCartItemNeedyPersonRequest } from "@/Application/Repos/Cart/Models/Requests/CreateCartItemNeedyPersonRequest";
import { UpdateCartItemNeedyPersonRequest } from "@/Application/Repos/Cart/Models/Requests/UpdateCartItemNeedyPersonRequest";
import { ValidateSingleCartItemRequest } from "@/Application/Repos/Cart/Models/Requests/ValidateSingleCartItemRequest";
import { ClearCartResponse } from "@/Application/Repos/Cart/Models/Responses/ClearCartResponse";
import { CreateCartItemNeedyPersonResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartItemNeedyPersonResponse";
import { CreateCartItemResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartItemResponse";
import { CreateCartResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartResponse";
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
