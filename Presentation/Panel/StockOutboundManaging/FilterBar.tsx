import { cookies } from "next/headers";
import { connection } from "next/server";
import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { GetAllPeopleGroupsService } from "@/Application/PeopleGroups/Services/GetAllPeopleGroupsService";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import { GetAllProvidersService } from "@/Application/Providers/Services/GetAllProvidersService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import FilterSelect from "@/Presentation/Panel/StockOutboundManaging/FilterSelect";

const PRICING_POLICY_OPTIONS: Array<{ value: string; label: string }> = [
  { value: PricingPolicy[PricingPolicy.FREE], label: "رایگان" },
  {
    value: PricingPolicy[PricingPolicy.DISCOUNT],
    label: "اعمال درصد تخفیف از ارزش مرجع کالا",
  },
];

export type FilterBarSearchParams = {
  peopleGroupId?: string;
  productName?: string;
  providerId?: string;
  pricingPolicy?: string;
};

type FilterBarProps = {
  searchParams?: FilterBarSearchParams;
};

async function createHttpWithAuth(): Promise<IHttpMethod> {
  await connection();
  const accessToken = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
  const http = new HttpServer();

  return {
    Fetch: async (url, options) => {
      const headers = new Headers(options?.headers);

      if (
        accessToken &&
        !headers.has("Authorization") &&
        !headers.has("authorization")
      ) {
        headers.set("Authorization", `Bearer ${accessToken}`);
      }

      return http.Fetch(url, {
        ...options,
        headers,
      });
    },
  };
}

const FilterBar = async ({ searchParams = {} }: FilterBarProps) => {
  const http = await createHttpWithAuth();

  const [peopleGroupsResult, productsResult, providersResult] =
    await Promise.allSettled([
      new GetAllPeopleGroupsService(http).GetAll({
        Page: 1,
        PageSize: 100,
        IsActive: true,
      }),
      new GetAllProductsService(http).GetAll({
        AdminList: true,
        Page: 1,
        PageSize: 100,
      }),
      new GetAllProvidersService(http).GetAll({
        Page: 1,
        PageSize: 100,
        IsActive: true,
      }),
    ]);

  const peopleGroupOptions =
    peopleGroupsResult.status === "fulfilled"
      ? peopleGroupsResult.value.Items.map((item) => ({
          value: String(item.Id),
          label: item.Name,
        }))
      : [];

  const productOptions =
    productsResult.status === "fulfilled"
      ? Array.from(
          new Map(
            productsResult.value.Items.filter((item) => item.ProductName).map(
              (item) => [item.ProductName, item.ProductName],
            ),
          ).entries(),
        ).map(([value, label]) => ({ value, label }))
      : [];

  const providerOptions =
    providersResult.status === "fulfilled"
      ? providersResult.value.Items.map((item) => ({
          value: String(item.Id),
          label: item.Name,
        }))
      : [];

  const selected = {
    peopleGroupId: searchParams.peopleGroupId ?? "",
    productName: searchParams.productName ?? "",
    providerId: searchParams.providerId ?? "",
    pricingPolicy: searchParams.pricingPolicy ?? "",
  };

  return (
    <form
      method="get"
      key={[
        selected.peopleGroupId,
        selected.productName,
        selected.providerId,
        selected.pricingPolicy,
      ].join("|")}
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <FilterSelect
        label="نام درخواست کننده"
        name="peopleGroupId"
        placeholder="همه درخواست کنندگان"
        options={peopleGroupOptions}
        defaultValue={selected.peopleGroupId}
      />

      <FilterSelect
        label="نام کالا"
        name="productName"
        placeholder="همه کالاها"
        options={productOptions}
        defaultValue={selected.productName}
      />

      <FilterSelect
        label="تامین کننده"
        name="providerId"
        placeholder="همه تامین کنندگان"
        options={providerOptions}
        defaultValue={selected.providerId}
      />

      <FilterSelect
        label="سیاست ارزش گذاری"
        name="pricingPolicy"
        placeholder="همه سیاست‌ها"
        options={PRICING_POLICY_OPTIONS}
        defaultValue={selected.pricingPolicy}
      />
    </form>
  );
};

export default FilterBar;
