import { cookies } from "next/headers";
import { connection } from "next/server";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { GetAllPeopleGroupsService } from "@/Application/PeopleGroups/Services/GetAllPeopleGroupsService";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import { GetAllProvidersService } from "@/Application/Providers/Services/GetAllProvidersService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import FilterSelect from "@/Presentation/Panel/StockOutboundManaging/FilterSelect";

export type FilterBarSearchParams = {
  peopleGroupId?: string;
  productName?: string;
  providerId?: string;
  searchQuery?: string;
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
    searchQuery: searchParams.searchQuery ?? "",
  };

  return (
    <form
      method="get"
      key={[
        selected.peopleGroupId,
        selected.productName,
        selected.providerId,
        selected.searchQuery,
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

      <label className="block text-sm font-medium text-foreground">
        شماره سفارش
        <div className="mt-1.5 flex gap-2">
          <input
            type="text"
            name="searchQuery"
            defaultValue={selected.searchQuery}
            placeholder="جستجوی شماره سفارش"
            className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
          >
            جستجو
          </button>
        </div>
      </label>
    </form>
  );
};

export default FilterBar;
