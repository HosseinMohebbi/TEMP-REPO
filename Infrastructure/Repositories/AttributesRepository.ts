import { IAttributesRepository } from "@/Application/Interfaces/IAttributesRepository";
import { GetCategoriesResponse } from "./Models/AttributesRepository/Reponses/GetCategoriesResponse";

export class AttributesRepository implements IAttributesRepository {
    GetCategories = (): GetCategoriesResponse[] => {
        return [
            { id: "1", title: "پوشاک", description: "پوشاک، کفش و اقلام ضروری" },
            { id: "2", title: "خانه و زندگی", description: "لوازم خانه، خواب و آشپزخانه" },
            { id: "3", title: "آموزشی", description: "لوازم‌التحریر، کیف و ملزومات" },
            { id: "4", title: "بهداشتی", description: "اقلام سلامت و بهداشت فردی" },
            { id: "5", title: "کودک و سرگرمی", description: "اسباب‌بازی و ملزومات کودک" },
            { id: "6", title: "سایر اقلام", description: "سایر نیازهای روزمره و حمایتی" },
        ];
    };
}
