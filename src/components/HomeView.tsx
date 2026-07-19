import Hero from "./Hero";
import FeatureStrip from "./FeatureStrip";
import Integrations from "./Integrations";
import Newsletter from "./Newsletter";
import HomeServicesSection from "./HomeServicesSection";
import HomeCtaBlock from "./HomeCtaBlock";

interface HomeViewProps {
  onPageChange: (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact", subItem?: string) => void;
  onOpenDemo: () => void;
}

export default function HomeView({ onPageChange, onOpenDemo }: HomeViewProps) {
  return (
    <div className="space-y-0">
      <Hero onOpenDemo={onOpenDemo} />

      <FeatureStrip />

      <HomeServicesSection onPageChange={onPageChange} />

      <HomeCtaBlock onOpenDemo={onOpenDemo} />

      <Integrations />

      <Newsletter />
    </div>
  );
}
