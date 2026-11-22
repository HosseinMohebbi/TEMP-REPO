import { Suspense } from "react";
import { CategoriesSection } from "@/Presentation/landing/CategoriesSection";
import { FeaturesSection } from "@/Presentation/landing/FeaturesSection";
import { Footer } from "@/Presentation/landing/Footer";
import { Header } from "@/Presentation/landing/Header";
import { HeroSection } from "@/Presentation/landing/HeroSection";
import { ProcessSection } from "@/Presentation/landing/ProcessSection";
import { RolesSection } from "@/Presentation/landing/RolesSection";

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <RolesSection />
        <ProcessSection />
        <Suspense fallback={null}>
          <CategoriesSection />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
