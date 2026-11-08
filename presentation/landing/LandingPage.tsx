import { CategoriesSection } from "./components/CategoriesSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProcessSection } from "./components/ProcessSection";
import { RolesSection } from "./components/RolesSection";

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <RolesSection />
        <ProcessSection />
        <CategoriesSection />
      </main>
      <Footer />
    </>
  );
}
