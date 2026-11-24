import { rolesContent } from "@/Domain/Contents/RolesContent";
import { DonorPathEntryButton } from "@/Presentation/components/DonorPathEntryButton";
import { GroupPathEntryButton } from "@/Presentation/components/GroupPathEntryButton";
import { FeatureIcon } from "@/Presentation/landing/FeatureIcon";

export function RolesSection() {
  return (
    <section id="join" className="bg-surface px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex max-w-3xl flex-col items-start sm:mb-10">
          <h2 className="mb-3 text-start text-2xl font-bold text-foreground sm:text-3xl">
            {rolesContent.title}
          </h2>
          <p className="text-start text-sm leading-7 text-muted sm:text-base">
            {rolesContent.subtitle}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {rolesContent.items.map((item) => {
            const isPrimary = item.variant === "primary";
            const ctaClassName = `inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
              isPrimary
                ? "bg-white text-brand hover:bg-brand-soft"
                : "bg-brand text-white hover:bg-brand-dark"
            }`;

            return (
              <article
                key={item.id}
                className={`flex flex-col rounded-[1.5rem] p-6 sm:p-7 ${
                  isPrimary
                    ? "bg-brand text-white"
                    : "border border-border bg-white text-foreground"
                }`}
              >
                <div
                  className={`mb-5 flex size-12 items-center justify-center rounded-2xl ${
                    isPrimary ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                  }`}
                >
                  <FeatureIcon name={item.icon} className="size-6" />
                </div>

                <h3 className="mb-3 text-lg font-bold">{item.title}</h3>
                <p
                  className={`mb-6 flex-1 text-sm leading-7 ${
                    isPrimary ? "text-white/85" : "text-muted"
                  }`}
                >
                  {item.description}
                </p>

                {item.id === "group" ? (
                  <GroupPathEntryButton
                    label={item.cta}
                    className={ctaClassName}
                  />
                ) : item.id === "donor" ? (
                  <DonorPathEntryButton
                    label={item.cta}
                    className={ctaClassName}
                  />
                ) : (
                  <a href="#login" className={ctaClassName}>
                    {item.cta}
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
