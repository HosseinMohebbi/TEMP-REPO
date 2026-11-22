import { heroContent } from "@/Domain/Contents/HeroContent";
import { Heart } from "lucide-react";

export function HeroSection() {
  return (
    <section className="bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[1.75rem] bg-hero-cream lg:grid-cols-2">
        <div className="relative order-1 min-h-[240px] sm:min-h-[320px] lg:order-2 lg:min-h-full">
          <img
            src="/images/hero.jpg"
            alt=""
            className="h-full w-full object-cover object-left"
            decoding="async"
          />
        </div>

        <div className="order-2 flex flex-col justify-center px-6 py-8 text-right sm:px-10 sm:py-12 lg:order-1 lg:px-12 lg:py-14">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-brand/20 bg-white/80 px-3 py-1.5 text-xs text-brand sm:text-sm">
            <Heart className="size-3.5 fill-brand text-brand" aria-hidden strokeWidth={1.5} />
            {heroContent.badge}
          </div>

          <p className="mb-3 text-sm text-muted sm:text-base">{heroContent.eyebrow}</p>

          <h1 className="mb-5 text-3xl font-extrabold leading-relaxed text-foreground sm:text-4xl lg:text-[2.6rem]">
            {heroContent.titleBefore}
            <span className="relative inline-block text-brand">
              {heroContent.titleHighlight}
              <span
                className="absolute inset-x-0 bottom-1 -z-10 h-2 rounded-sm bg-[#e8c9a0]/70"
                aria-hidden
              />
            </span>
            {heroContent.titleAfter}
          </h1>

          <p className="max-w-xl text-sm leading-8 text-foreground/75 sm:text-base">
            {heroContent.description}
          </p>
        </div>
      </div>
    </section>
  );
}
