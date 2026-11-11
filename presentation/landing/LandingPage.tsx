import { Suspense } from "react";
import { CategoriesSection } from "@/presentation/landing/CategoriesSection";
import { FeaturesSection } from "@/presentation/landing/FeaturesSection";
import { Footer } from "@/presentation/landing/Footer";
import { Header } from "@/presentation/landing/Header";
import { HeroSection } from "@/presentation/landing/HeroSection";
import { ProcessSection } from "@/presentation/landing/ProcessSection";
import { RolesSection } from "@/presentation/landing/RolesSection";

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
