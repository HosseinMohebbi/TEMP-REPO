import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type Props = {
  MainCategory: string;
  Subcategory: string;
  SubCategoryType: string;
};

function CategoriesPeer({
  MainCategory,
  Subcategory,
  SubCategoryType,
}: Props) {
  const label = [MainCategory, Subcategory, SubCategoryType]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" / ");

  if (!label) {
    return null;
  }

  return (
    <span className="inline-flex items-center rounded-full bg-[#e8f3ef] px-3 py-1 text-xs font-bold text-[#1f6b4f]">
      {toPersianDigits(label)}
    </span>
  );
}

export default CategoriesPeer;
