import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

/** Matches seeded ProductUnitLookup.Count values used by cart needy-person rules. */
export function getProductUnitCount(unit: ProductUnit | null | undefined): number {
  switch (unit) {
    case ProductUnit.HALF_DOZEN:
      return 6;
    case ProductUnit.PAIR:
      return 2;
    case ProductUnit.CARTON:
      return 12;
    case ProductUnit.PACK:
    default:
      return 1;
  }
}
