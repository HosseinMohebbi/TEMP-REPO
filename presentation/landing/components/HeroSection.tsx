import { heroContent } from "../data/static-content";

export function HeroSection() {
  return (
    <section className="bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem]">
        <img
          src="/images/hero.jpg"
          alt="نیکی را به مقصد می‌رسانیم — برسان"
          width={1024}
          height={403}
          className="h-auto w-full max-w-full object-contain"
          decoding="async"
        />

        {/* Accessible copy; the visible banner already includes the designed text */}
        <div className="sr-only">
          <p>{heroContent.badge}</p>
          <p>{heroContent.eyebrow}</p>
          <h1>
            {heroContent.titleBefore}
            {heroContent.titleHighlight}
            {heroContent.titleAfter}
          </h1>
          <p>{heroContent.description}</p>
        </div>
      </div>
    </section>
  );
}
