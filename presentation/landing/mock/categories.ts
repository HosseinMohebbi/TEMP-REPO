export type Category = {
  id: string;
  title: string;
  description: string;
};

/**
 * Temporary mock for the categories section.
 * Replace with API response when the endpoint is ready.
 */
export const mockCategories: Category[] = [
  {
    id: "1",
    title: "پوشاک",
    description: "پوشاک، کفش و اقلام ضروری",
  },
  {
    id: "2",
    title: "خانه و زندگی",
    description: "لوازم خانه، خواب و آشپزخانه",
  },
  {
    id: "3",
    title: "آموزشی",
    description: "لوازم‌التحریر، کیف و ملزومات",
  },
  {
    id: "4",
    title: "بهداشتی",
    description: "اقلام سلامت و بهداشت فردی",
  },
  {
    id: "5",
    title: "کودک و سرگرمی",
    description: "اسباب‌بازی و ملزومات کودک",
  },
  {
    id: "6",
    title: "سایر اقلام",
    description: "سایر نیازهای روزمره و حمایتی",
  },
];

export async function getCategories(): Promise<Category[]> {
  // Simulates a future API call
  return mockCategories;
}
