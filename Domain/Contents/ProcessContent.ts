type ProcessContentStepType = {
    step: number;
    title: string;
    description: string
}

type ProcessContentType = {
    badge: string;
    title: string;
    steps: ProcessContentStepType[]
} 

export const processContent: ProcessContentType = {
    badge: "مسیر شفاف نیکی",
    title: "از یک تصمیم خوب تا یک تغییر واقعی",
    steps: [
      {
        step: 1,
        title: "تأمین کالا",
        description:
          "بنیاد، خیرین یا تولیدکنندگان کالا را در سامانه پیشنهاد و به انبار تحویل می‌دهند.",
      },
      {
        step: 2,
        title: "عرضه هوشمند",
        description:
          "اقلام پس از ثبت، ارزش‌گذاری و کنترل موجودی در کاتالوگ مناسب نمایش داده می‌شوند.",
      },
      {
        step: 3,
        title: "انتخاب و تحویل",
        description:
          "گروه‌های مجاز با اعتبار حمایتی، کالاها را سفارش داده و با رهگیری دریافت می‌کنند.",
      },
      {
        step: 4,
        title: "ثبت اثر نهایی",
        description:
          "گروه‌ها دریافت‌کنندگان واقعی را ثبت می‌کنند و حامی گزارش اختصاصی می‌بیند.",
      },
    ],
  };