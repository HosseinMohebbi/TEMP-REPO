import { IAttributesRepository } from "@/Application/Repos/Interface/IAttributesRepository";
import { GetActivityTypesResponse } from "../../Application/Repos/Models/GetActivityTypesResponse";
import { GetCategoriesResponse } from "../../Application/Repos/Models/GetCategoriesResponse";
import { GetProvincesResponse } from "../../Application/Repos/Models/GetProvincesResponse";

export class AttributesRepository implements IAttributesRepository {
  // private readonly _http : IHttpMethod;
  // constructor(httpMethod : Ihtttmethod)
  // {
  //     this._http = new httpMethod();
  // }
  GetCategories = (): GetCategoriesResponse[] => {
    // this._hhtpService.fetch()
    return [
      { id: "1", title: "پوشاک", description: "پوشاک، کفش و اقلام ضروری" },
      {
        id: "2",
        title: "خانه و زندگی",
        description: "لوازم خانه، خواب و آشپزخانه",
      },
      { id: "3", title: "آموزشی", description: "لوازم‌التحریر، کیف و ملزومات" },
      { id: "4", title: "بهداشتی", description: "اقلام سلامت و بهداشت فردی" },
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
  };

  GetProvinces = (): GetProvincesResponse[] => {
    return [
      { id: "1", title: "تهران" },
      { id: "2", title: "اصفهان" },
      { id: "3", title: "خراسان رضوی" },
      { id: "4", title: "فارس" },
      { id: "5", title: "آذربایجان شرقی" },
      { id: "6", title: "آذربایجان غربی" },
      { id: "7", title: "اردبیل" },
      { id: "8", title: "البرز" },
      { id: "9", title: "ایلام" },
      { id: "10", title: "بوشهر" },
      { id: "11", title: "چهارمحال و بختیاری" },
      { id: "12", title: "خراسان جنوبی" },
      { id: "13", title: "خراسان شمالی" },
      { id: "14", title: "خوزستان" },
      { id: "15", title: "زنجان" },
      { id: "16", title: "سمنان" },
      { id: "17", title: "سیستان و بلوچستان" },
      { id: "18", title: "قزوین" },
      { id: "19", title: "قم" },
      { id: "20", title: "کردستان" },
      { id: "21", title: "کرمان" },
      { id: "22", title: "کرمانشاه" },
      { id: "23", title: "کهگیلویه و بویراحمد" },
      { id: "24", title: "گلستان" },
      { id: "25", title: "گیلان" },
      { id: "26", title: "لرستان" },
      { id: "27", title: "مازندران" },
      { id: "28", title: "مرکزی" },
      { id: "29", title: "هرمزگان" },
      { id: "30", title: "همدان" },
      { id: "31", title: "یزد" },
    ];
  };

  GetActivityTypes = (): GetActivityTypesResponse[] => {
    return [
      { id: "1", title: "خیر فردی" },
      { id: "2", title: "تأمین‌کننده" },
      { id: "3", title: "شرکت / مجموعه حمایتی" },
      { id: "4", title: "نهاد حامی" },
    ];
  };
}
