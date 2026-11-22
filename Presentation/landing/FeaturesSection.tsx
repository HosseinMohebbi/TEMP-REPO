import { featuresContent } from "@/Domain/Contents/MainPageFeatures";
import { FeatureIcon } from "@/Presentation/landing/FeatureIcon";

const featureIconShellClass =
  "flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand";

export function FeaturesSection() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-start sm:mb-10">
          <h2 className="text-start text-2xl font-bold text-foreground sm:text-3xl">
            {featuresContent.title}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featuresContent.items.map((item) => (
            <article
              key={item.id}
              className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4 shadow-[0_1px_2px_rgba(15,95,86,0.04)]"
            >
              <div className={featureIconShellClass}>
                <FeatureIcon name={item.icon} className="size-5 text-brand" />
              </div>
              <div className="min-w-0 pt-0.5 text-right">
                <h3 className="mb-1 text-sm font-bold text-foreground sm:text-base">
                  {item.title}
                </h3>
                <p className="text-xs leading-6 text-muted sm:text-sm">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
