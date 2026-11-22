import { processContent } from "@/Domain/Contents/ProcessContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export function ProcessSection() {
  return (
    <section id="how-it-works" className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-start sm:mb-10">
          <h2 className="text-start text-2xl font-bold text-foreground sm:text-3xl">
            {processContent.title}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {processContent.steps.map((item) => (
            <article
              key={item.step}
              className="rounded-[1.5rem] border border-border bg-surface p-5 sm:p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {toPersianDigits(item.step)}
                </div>
                <h3 className="text-base font-bold text-foreground">{item.title}</h3>
              </div>
              <p className="text-sm leading-7 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
