import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IOrderRepository } from "@/Application/Repos/Order/Interface/IOrderRepository";
import { CreateOrderRequest } from "@/Application/Repos/Order/Models/Requests/CreateOrderRequest";
import { GetActiveOrdersForStockHolderRequest } from "@/Application/Repos/Order/Models/Requests/GetActiveOrdersForStockHolderRequest";
import { GetAllOrdersCountRequest } from "@/Application/Repos/Order/Models/Requests/GetAllOrdersCountRequest";
import { GetAllOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetAllOrdersRequest";
import { GetApprovedOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetApprovedOrdersRequest";
import { GetOutboundedOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetOutboundedOrdersRequest";
import { SetOrderPaidRequest } from "@/Application/Repos/Order/Models/Requests/SetOrderPaidRequest";
import { SetOrderPostCodeRequest } from "@/Application/Repos/Order/Models/Requests/SetOrderPostCodeRequest";
import { UpdateOrderRequest } from "@/Application/Repos/Order/Models/Requests/UpdateOrderRequest";
import { CancelOrderResponse } from "@/Application/Repos/Order/Models/Responses/CancelOrderResponse";
import { CreateOrderResponse } from "@/Application/Repos/Order/Models/Responses/CreateOrderResponse";
import { GetActiveOrdersForStockHolderResponse } from "@/Application/Repos/Order/Models/Responses/GetActiveOrdersForStockHolderResponse";
import { GetAllOrdersCountResponse } from "@/Application/Repos/Order/Models/Responses/GetAllOrdersCountResponse";
import { GetAllOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetAllOrdersResponse";
import { GetApprovedOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetApprovedOrdersResponse";
import { GetOrderFullDetailResponse } from "@/Application/Repos/Order/Models/Responses/GetOrderFullDetailResponse";
import { GetOrderReceiverInfoResponse } from "@/Application/Repos/Order/Models/Responses/GetOrderReceiverInfoResponse";
import { GetOrderResponse } from "@/Application/Repos/Order/Models/Responses/GetOrderResponse";
import { GetOutboundedOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetOutboundedOrdersResponse";
import { SetOrderPaidResponse } from "@/Application/Repos/Order/Models/Responses/SetOrderPaidResponse";
import { SetOrderPostCodeResponse } from "@/Application/Repos/Order/Models/Responses/SetOrderPostCodeResponse";
import { UpdateOrderResponse } from "@/Application/Repos/Order/Models/Responses/UpdateOrderResponse";
import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";
import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";
import { CalculateOrderPricesResponse } from "@/Application/Repos/Order/Models/Responses/CalculateOrderPricesResponse";
import { ValidateOrderResponse } from "@/Application/Repos/Order/Models/Responses/ValidateOrderResponse";
import { ValidateOrderRequest } from "@/Application/Repos/Order/Models/Requests/ValidateOrderRequest";

function toStatusQueryValue(status: OrderStatus): string {
  return OrderStatus[status] ?? String(status);
}

function toPricingPolicyQueryValue(policy: PricingPolicy): string {
  return PricingPolicy[policy] ?? String(policy);
}

function extractApiError(
  payload: Record<string, unknown>,
  fallback: string,
): string {
  const list = (payload.errors ?? payload.Errors) as
    | string[]
    | null
    | undefined;
  if (Array.isArray(list) && list.length > 0 && list[0]) {
    return String(list[0]);
  }

  const title = payload.title ?? payload.Title;
  if (typeof title === "string" && title.trim()) {
    return title;
  }

  const detail = payload.detail ?? payload.Detail;
  if (typeof detail === "string" && detail.trim()) {
    return detail;
  }

  return fallback;
}

export class OrderRepository implements IOrderRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (
    request: CreateOrderRequest,
  ): Promise<CreateOrderResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Order/create"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        acceptTerms: request.acceptTerms,
        address: {
          receiverName: request.address.receiverName,
          receiverPhoneNumber: request.address.receiverPhoneNumber,
          cityId: request.address.cityId,
          provinceId: request.address.provinceId,
          postalCode: request.address.postalCode,
          address: request.address.address,
        },
        items: (request.items ?? []).map((item) => ({
          productId: item.productId,
          providerId: item.providerId,
          count: item.count,
          colorId: item.colorId,
          sizeUnitId: item.sizeUnitId,
          needyPersonIds: item.needyPersonIds ?? [],
        })),
      }),
    });
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(extractApiError(payload, "ایجاد سفارش ناموفق بود."));
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const orderId = Number(data.orderId ?? data.OrderId);
    const status = Number(data.status ?? data.Status);
    const totalCost = Number(data.totalCost ?? data.TotalCost);
    const walletPaidAmount = Number(
      data.walletPaidAmount ?? data.WalletPaidAmount ?? 0,
    );
    const bankPaidAmount = Number(data.bankPaidAmount ?? data.BankPaidAmount ?? 0);
    const totalServiceCost = Number(
      data.totalServiceCost ?? data.TotalServiceCost ?? 0,
    );

    if (!Number.isFinite(orderId) || orderId <= 0) {
      throw new Error("ایجاد سفارش ناموفق بود.");
    }

    return {
      orderId,
      status: (Number.isFinite(status)
        ? status
        : OrderStatus.PENDING) as OrderStatus,
      totalCost: Number.isFinite(totalCost) ? totalCost : 0,
      walletPaidAmount: Number.isFinite(walletPaidAmount) ? walletPaidAmount : 0,
      bankPaidAmount: Number.isFinite(bankPaidAmount) ? bankPaidAmount : 0,
      totalServiceCost: Number.isFinite(totalServiceCost) ? totalServiceCost : 0,
    };
  };

  Update = async (
    orderId: number,
    request: UpdateOrderRequest,
  ): Promise<UpdateOrderResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/update/${orderId}`),
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdateOrderResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ویرایش سفارش ناموفق بود.");
    }

    return payload.data;
  };

  Cancel = async (orderId: number): Promise<CancelOrderResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/cancel/${orderId}`),
      { method: "POST" },
    );
    const payload: ApiResponse<CancelOrderResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "لغو سفارش ناموفق بود.");
    }

    return payload.data;
  };

  SetPaid = async (
    request: SetOrderPaidRequest,
  ): Promise<SetOrderPaidResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Order/setpaid"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<SetOrderPaidResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ثبت پرداخت سفارش ناموفق بود.");
    }

    return payload.data;
  };

  GetAll = async (
    request: GetAllOrdersRequest = {},
  ): Promise<GetAllOrdersResponse> => {
    const url = new URL(backendUrl("/api/Order/getall"));

    if (request.status != null) {
      url.searchParams.set("Status", String(request.status));
    }
    if (request.fromDate) {
      url.searchParams.set("FromDate", request.fromDate);
    }
    if (request.toDate) {
      url.searchParams.set("ToDate", request.toDate);
    }
    if (request.searchQuery) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageCount != null) {
      url.searchParams.set("PageCount", String(request.pageCount));
    }

    const response = await this._http.Fetch(url.toString());
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      const errors = payload.errors as string[] | null | undefined;
      throw new Error(errors?.[0] ?? "دریافت لیست سفارش‌ها ناموفق بود.");
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const rawOrders = (data.orders ?? data.Orders ?? []) as unknown[];

    return {
      orders: (Array.isArray(rawOrders) ? rawOrders : []).map((rawOrder) => {
        const item = (rawOrder ?? {}) as Record<string, unknown>;
        return {
          id: Number(item.id ?? item.Id ?? 0),
          createdAt: String(item.createdAt ?? item.CreatedAt ?? ""),
          itemCount: Number(item.itemCount ?? item.ItemCount ?? 0),
          productCount: Number(item.productCount ?? item.ProductCount ?? 0),
          totalCost: Number(item.totalCost ?? item.TotalCost ?? 0),
          totalServiceCost: Number(
            item.totalServiceCost ?? item.TotalServiceCost ?? 0,
          ),
          walletPaidAmount: Number(
            item.walletPaidAmount ?? item.WalletPaidAmount ?? 0,
          ),
          bankPaidAmount: Number(
            item.bankPaidAmount ?? item.BankPaidAmount ?? 0,
          ),
          status: Number(item.status ?? item.Status ?? 0) as OrderStatus,
          userName: String(item.userName ?? item.UserName ?? ""),
          peopleGroupId: Number(item.peopleGroupId ?? item.PeopleGroupId ?? 0),
          peopleGroupName: String(
            item.peopleGroupName ?? item.PeopleGroupName ?? "",
          ),
          postCode: String(item.postCode ?? item.PostCode ?? ""),
        };
      }),
      page: Number(data.page ?? data.Page ?? request.page ?? 1),
      pageCount: Number(
        data.pageCount ?? data.PageCount ?? request.pageCount ?? 10,
      ),
      totalCount: Number(data.totalCount ?? data.TotalCount ?? 0),
    };
  };

  GetAllCount = async (
    request: GetAllOrdersCountRequest = {},
  ): Promise<GetAllOrdersCountResponse> => {
    const url = new URL(backendUrl("/api/Order/getallcount"));

    if (request.status != null) {
      url.searchParams.set("Status", toStatusQueryValue(request.status));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllOrdersCountResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت تعداد سفارش‌ها ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetActiveForStockHolder = async (
    request: GetActiveOrdersForStockHolderRequest = {},
  ): Promise<GetActiveOrdersForStockHolderResponse> => {
    const url = new URL(backendUrl("/api/Order/getactiveforstockholder"));

    if (request.peopleGroupId != null) {
      url.searchParams.set("PeopleGroupId", String(request.peopleGroupId));
    }
    if (request.productName) {
      url.searchParams.set("ProductName", request.productName);
    }
    if (request.providerId != null) {
      url.searchParams.set("ProviderId", String(request.providerId));
    }
    if (request.pricingPolicy != null) {
      url.searchParams.set(
        "PricingPolicy",
        toPricingPolicyQueryValue(request.pricingPolicy),
      );
    }
    if (request.searchQuery) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetActiveOrdersForStockHolderResponse> =
      await response.json();

    if (!response.ok) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت سفارش‌های فعال انباردار ناموفق بود.",
      );
    }

    return payload.data ?? { orders: [] };
  };

  GetOutboundedOrders = async (
    request: GetOutboundedOrdersRequest = {},
  ): Promise<GetOutboundedOrdersResponse> => {
    const url = new URL(backendUrl("/api/Order/getoutboundedorders"));

    if (request.peopleGroupId != null) {
      url.searchParams.set("PeopleGroupId", String(request.peopleGroupId));
    }
    if (request.productName) {
      url.searchParams.set("ProductName", request.productName);
    }
    if (request.providerId != null) {
      url.searchParams.set("ProviderId", String(request.providerId));
    }
    if (request.pricingPolicy != null) {
      url.searchParams.set(
        "PricingPolicy",
        toPricingPolicyQueryValue(request.pricingPolicy),
      );
    }
    if (request.searchQuery) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetOutboundedOrdersResponse> =
      await response.json();

    if (!response.ok) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت سفارش‌های دارای حواله خروج ناموفق بود.",
      );
    }

    return payload.data ?? { orders: [] };
  };

  GetApprovedOrders = async (
    request: GetApprovedOrdersRequest = {},
  ): Promise<GetApprovedOrdersResponse> => {
    const url = new URL(backendUrl("/api/Order/getapprovedorders"));

    if (request.peopleGroupId != null) {
      url.searchParams.set("PeopleGroupId", String(request.peopleGroupId));
    }
    if (request.phoneQuery) {
      url.searchParams.set("PhoneQuery", request.phoneQuery);
    }
    if (request.orderCodeQuery) {
      url.searchParams.set("OrderCodeQuery", request.orderCodeQuery);
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageCount != null) {
      url.searchParams.set("PageCount", String(request.pageCount));
    }

    const response = await this._http.Fetch(url.toString());
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        extractApiError(payload, "دریافت سفارش‌های تأییدشده ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const rawOrders = (data.orders ?? data.Orders ?? []) as unknown[];

    return {
      orders: (Array.isArray(rawOrders) ? rawOrders : []).map((rawOrder) => {
        const item = (rawOrder ?? {}) as Record<string, unknown>;
        return {
          id: Number(item.id ?? item.Id ?? 0),
          receiverName: String(item.receiverName ?? item.ReceiverName ?? ""),
          receiverPhoneNumber: String(
            item.receiverPhoneNumber ?? item.ReceiverPhoneNumber ?? "",
          ),
          cityName: String(item.cityName ?? item.CityName ?? ""),
          provinceName: String(item.provinceName ?? item.ProvinceName ?? ""),
          address: String(item.address ?? item.Address ?? ""),
          status: Number(item.status ?? item.Status ?? 0) as OrderStatus,
        };
      }),
      page: Number(data.page ?? data.Page ?? request.page ?? 1),
      pageCount: Number(data.pageCount ?? data.PageCount ?? 0),
      totalCount: Number(data.totalCount ?? data.TotalCount ?? 0),
    };
  };

  SetPostCode = async (
    orderId: number,
    request: SetOrderPostCodeRequest,
  ): Promise<SetOrderPostCodeResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/setpostcode/${orderId}`),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postCode: request.postCode }),
      },
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        extractApiError(payload, "ثبت کد رهگیری مرسوله ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;

    return {
      orderId: Number(data.orderId ?? data.OrderId ?? orderId),
      postCode: String(data.postCode ?? data.PostCode ?? request.postCode),
      status: Number(data.status ?? data.Status ?? 0) as OrderStatus,
    };
  };

  GetReceiverInfo = async (
    orderId: number,
  ): Promise<GetOrderReceiverInfoResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/getreceiverinfo/${orderId}`),
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        extractApiError(payload, "دریافت اطلاعات تحویل‌گیرنده ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? null) as Record<
      string,
      unknown
    > | null;

    if (!data) {
      throw new Error("دریافت اطلاعات تحویل‌گیرنده ناموفق بود.");
    }

    return {
      orderCode: Number(data.orderCode ?? data.OrderCode ?? orderId),
      requesterName: String(data.requesterName ?? data.RequesterName ?? ""),
      receiverName: String(data.receiverName ?? data.ReceiverName ?? ""),
      receiverPhoneNumber: String(
        data.receiverPhoneNumber ?? data.ReceiverPhoneNumber ?? "",
      ),
      cityName: String(data.cityName ?? data.CityName ?? ""),
      provinceName: String(data.provinceName ?? data.ProvinceName ?? ""),
      address: String(data.address ?? data.Address ?? ""),
    };
  };

  Get = async (orderId: number): Promise<GetOrderResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/get/${orderId}`),
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        extractApiError(payload, "دریافت جزئیات سفارش ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? null) as Record<
      string,
      unknown
    > | null;

    if (!data) {
      throw new Error("دریافت جزئیات سفارش ناموفق بود.");
    }

    const rawItems = (data.items ?? data.Items ?? []) as unknown[];
    const rawWalletPayments = (data.walletPayments ??
      data.WalletPayments ??
      []) as unknown[];
    const rawBankPayments = (data.bankPayments ??
      data.BankPayments ??
      []) as unknown[];

    return {
      id: Number(data.id ?? data.Id ?? orderId),
      productsCount: Number(data.productsCount ?? data.ProductsCount ?? 0),
      productQuantity: Number(data.productQuantity ?? data.ProductQuantity ?? 0),
      totalCost: Number(data.totalCost ?? data.TotalCost ?? 0),
      totalServiceCost: Number(
        data.totalServiceCost ?? data.TotalServiceCost ?? 0,
      ),
      walletPaidAmount: Number(
        data.walletPaidAmount ?? data.WalletPaidAmount ?? 0,
      ),
      bankPaidAmount: Number(data.bankPaidAmount ?? data.BankPaidAmount ?? 0),
      status: Number(data.status ?? data.Status ?? 0) as OrderStatus,
      userId: Number(data.userId ?? data.UserId ?? 0),
      userName: String(data.userName ?? data.UserName ?? ""),
      peopleGroupId: Number(data.peopleGroupId ?? data.PeopleGroupId ?? 0),
      peopleGroupName: String(data.peopleGroupName ?? data.PeopleGroupName ?? ""),
      createdAt: String(data.createdAt ?? data.CreatedAt ?? ""),
      items: rawItems.map((rawItem) => {
        const item = (rawItem ?? {}) as Record<string, unknown>;
        const ourPriceRaw = item.ourPrice ?? item.OurPrice;
        const realPriceRaw = item.realPrice ?? item.RealPrice;
        const serviceCostCategoryRaw =
          item.serviceCostCategoryId ?? item.ServiceCostCategoryId;
        return {
          id: Number(item.id ?? item.Id ?? 0),
          productId: Number(item.productId ?? item.ProductId ?? 0),
          productName: String(item.productName ?? item.ProductName ?? ""),
          productCode:
            item.productCode == null && item.ProductCode == null
              ? null
              : String(item.productCode ?? item.ProductCode ?? ""),
          providerId: Number(item.providerId ?? item.ProviderId ?? 0),
          providerName: String(item.providerName ?? item.ProviderName ?? ""),
          colorId: Number(item.colorId ?? item.ColorId ?? 0),
          colorName: String(item.colorName ?? item.ColorName ?? ""),
          sizeUnitId: Number(item.sizeUnitId ?? item.SizeUnitId ?? 0),
          sizeName: String(item.sizeName ?? item.SizeName ?? ""),
          count: Number(item.count ?? item.Count ?? 0),
          ourPrice:
            ourPriceRaw == null || ourPriceRaw === ""
              ? null
              : Number(ourPriceRaw),
          realPrice:
            realPriceRaw == null || realPriceRaw === ""
              ? null
              : Number(realPriceRaw),
          serviceCostCategoryId:
            serviceCostCategoryRaw == null || serviceCostCategoryRaw === ""
              ? null
              : Number(serviceCostCategoryRaw),
          serviceCost: Number(item.serviceCost ?? item.ServiceCost ?? 0),
        };
      }),
      walletPayments: rawWalletPayments.map((rawPayment) => {
        const payment = (rawPayment ?? {}) as Record<string, unknown>;
        return {
          providerId: Number(payment.providerId ?? payment.ProviderId ?? 0),
          providerName: String(
            payment.providerName ?? payment.ProviderName ?? "",
          ),
          amount: Number(payment.amount ?? payment.Amount ?? 0),
        };
      }),
      bankPayments: rawBankPayments.map((rawPayment) => {
        const payment = (rawPayment ?? {}) as Record<string, unknown>;
        const transactionRaw =
          payment.transactionId ?? payment.TransactionId ?? null;
        return {
          amount: Number(payment.amount ?? payment.Amount ?? 0),
          transactionId:
            transactionRaw == null || transactionRaw === ""
              ? null
              : Number(transactionRaw),
        };
      }),
    };
  };

  GetFullDetail = async (
    orderId: number,
  ): Promise<GetOrderFullDetailResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/getfulldetail/${orderId}`),
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      const errors = payload.errors as string[] | null | undefined;
      throw new Error(
        errors?.[0] ?? "دریافت جزئیات کامل سفارش ناموفق بود.",
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const rawItems = (data.items ?? data.Items ?? []) as unknown[];
    const rawRecipients = (data.recipients ?? data.Recipients ?? []) as unknown[];
    const rawReceiver = (data.receiver ?? data.Receiver ?? {}) as Record<
      string,
      unknown
    >;

    return {
      items: (Array.isArray(rawItems) ? rawItems : []).map((rawItem) => {
        const item = (rawItem ?? {}) as Record<string, unknown>;
        return {
          productName: String(item.productName ?? item.ProductName ?? ""),
          providerName: String(item.providerName ?? item.ProviderName ?? ""),
          count: String(item.count ?? item.Count ?? ""),
          unitName: String(item.unitName ?? item.UnitName ?? ""),
          colorName: String(item.colorName ?? item.ColorName ?? ""),
          sizeName: String(item.sizeName ?? item.SizeName ?? ""),
        };
      }),
      recipients: (Array.isArray(rawRecipients) ? rawRecipients : []).map(
        (rawRecipient) => {
          const recipient = (rawRecipient ?? {}) as Record<string, unknown>;
          return {
            productName: String(
              recipient.productName ?? recipient.ProductName ?? "",
            ),
            deliveryDate: String(
              recipient.deliveryDate ?? recipient.DeliveryDate ?? "",
            ),
            deliveryCount: String(
              recipient.deliveryCount ?? recipient.DeliveryCount ?? "",
            ),
            sizeName: String(recipient.sizeName ?? recipient.SizeName ?? ""),
            colorName: String(recipient.colorName ?? recipient.ColorName ?? ""),
            firstName: String(recipient.firstName ?? recipient.FirstName ?? ""),
            lastName: String(recipient.lastName ?? recipient.LastName ?? ""),
            phoneNumber: String(
              recipient.phoneNumber ?? recipient.PhoneNumber ?? "",
            ),
            provinceName: String(
              recipient.provinceName ?? recipient.ProvinceName ?? "",
            ),
            cityName: String(recipient.cityName ?? recipient.CityName ?? ""),
          };
        },
      ),
      receiver: {
        firstName: String(rawReceiver.firstName ?? rawReceiver.FirstName ?? ""),
        lastName: String(rawReceiver.lastName ?? rawReceiver.LastName ?? ""),
        phoneNumber: String(
          rawReceiver.phoneNumber ?? rawReceiver.PhoneNumber ?? "",
        ),
        provinceName: String(
          rawReceiver.provinceName ?? rawReceiver.ProvinceName ?? "",
        ),
        cityName: String(rawReceiver.cityName ?? rawReceiver.CityName ?? ""),
        postalCode: String(
          rawReceiver.postalCode ?? rawReceiver.PostalCode ?? "",
        ),
        address: String(rawReceiver.address ?? rawReceiver.Address ?? ""),
      },
    };
  };
  ValidateOrder = async (
    request: ValidateOrderRequest,
  ): Promise<ValidateOrderResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/Order/validate"),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: (request.items ?? []).map((item) => ({
            productId: item.productId,
            providerId: item.providerId,
            count: item.count,
            colorId: item.colorId,
            sizeUnitId: item.sizeUnitId,
            needyPersonIds: item.needyPersonIds ?? [],
          })),
        }),
      },
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      const errors = payload.errors as string[] | null | undefined;
      throw new Error(errors?.[0] ?? "اعتبارسنجی سفارش ناموفق بود.");
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const isValid = Boolean(data.isValid ?? data.IsValid);
    const rawErrors = (data.errors ?? data.Errors) as
      | string[]
      | null
      | undefined;
    const errors =
      Array.isArray(rawErrors) && rawErrors.length > 0
        ? rawErrors.map(String)
        : null;

    return { IsValid: isValid, Errors: errors };
  };

  CalculatePrices = async (
    request: ValidateOrderRequest,
  ): Promise<CalculateOrderPricesResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/Order/calculateprices"),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: (request.items ?? []).map((item) => ({
            productId: item.productId,
            providerId: item.providerId,
            count: item.count,
            colorId: item.colorId,
            sizeUnitId: item.sizeUnitId,
            needyPersonIds: item.needyPersonIds ?? [],
          })),
        }),
      },
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      const errors = payload.errors as string[] | null | undefined;
      throw new Error(errors?.[0] ?? "محاسبه قیمت سفارش ناموفق بود.");
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;

    const totalOrderAmount = Number(
      data.totalOrderAmount ?? data.TotalOrderAmount ?? 0,
    );
    const walletWithdrawableAmount = Number(
      data.walletWithdrawableAmount ?? data.WalletWithdrawableAmount ?? 0,
    );
    const applicantPayableAmount = Number(
      data.applicantPayableAmount ?? data.ApplicantPayableAmount ?? 0,
    );
    const totalServiceCost = Number(
      data.totalServiceCost ?? data.TotalServiceCost ?? 0,
    );
    const finalPayableAmount = Number(
      data.finalPayableAmount ?? data.FinalPayableAmount ?? 0,
    );

    return {
      totalOrderAmount: Number.isFinite(totalOrderAmount)
        ? totalOrderAmount
        : 0,
      walletWithdrawableAmount: Number.isFinite(walletWithdrawableAmount)
        ? walletWithdrawableAmount
        : 0,
      applicantPayableAmount: Number.isFinite(applicantPayableAmount)
        ? applicantPayableAmount
        : 0,
      totalServiceCost: Number.isFinite(totalServiceCost)
        ? totalServiceCost
        : 0,
      finalPayableAmount: Number.isFinite(finalPayableAmount)
        ? finalPayableAmount
        : 0,
    };
  };
}
