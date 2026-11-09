import { CategoriesSection } from "./CategoriesSection";
import { FeaturesSection } from "./FeaturesSection";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { ProcessSection } from "./ProcessSection";
import { RolesSection } from "./RolesSection";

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
