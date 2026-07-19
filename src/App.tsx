import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomeView from "./components/HomeView";
import ProductsView from "./components/ProductsView";
import PricingView from "./components/PricingView";
import ServicesView from "./components/ServicesView";
import ConsultingView from "./components/ConsultingView";
import ContactView from "./components/ContactView";
import Footer from "./components/Footer";
import ChatbotWidget from "./components/ChatbotWidget";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "products" | "pricing" | "services" | "consulting" | "contact" >("home");
  const [activeSubProduct, setActiveSubProduct] = useState<string>("ecommerce");
  const [activeSubService, setActiveSubService] = useState<"managed-bi" | "web-development" | "web-maintenance" | "data-load-monitoring" | "bi-helpdesk" | "power-bi">("managed-bi");
  const [activeSubConsulting, setActiveSubConsulting] = useState<"bi-consulting" | "azure-data-factory" | "azure-databricks" | "microsoft-bi" | "microsoft-fabric" | "power-bi">("bi-consulting");

  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace("#", "").toLowerCase();
      if (rawHash.startsWith("products/")) {
        setCurrentPage("products");
        const sub = rawHash.replace("products/", "");
        if (["digital-marketing", "ecommerce", "finance", "seo-reporting", "ppc", "social", "white-label"].includes(sub)) {
          setActiveSubProduct(sub);
        }
      } else if (rawHash.startsWith("services/")) {
        setCurrentPage("services");
        const sub = rawHash.replace("services/", "");
        if (["managed-bi", "web-development", "web-maintenance", "data-load-monitoring", "bi-helpdesk", "power-bi"].includes(sub)) {
          setActiveSubService(sub as any);
        }
      } else if (rawHash.startsWith("consulting/")) {
        setCurrentPage("consulting");
        const sub = rawHash.replace("consulting/", "");
        if (["bi-consulting", "azure-data-factory", "azure-databricks", "microsoft-bi", "microsoft-fabric", "power-bi"].includes(sub)) {
          setActiveSubConsulting(sub as any);
        }
      } else if (["home", "products", "pricing", "services", "consulting", "contact"].includes(rawHash)) {
        setCurrentPage(rawHash as any);
        if (rawHash === "products") {
          setActiveSubProduct("digital-marketing");
        } else if (rawHash === "services") {
          setActiveSubService("managed-bi");
        } else if (rawHash === "consulting") {
          setActiveSubConsulting("bi-consulting");
        }
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); 

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handlePageChange = (
    page: "home" | "products" | "pricing" | "services" | "consulting" | "contact",
    subItem?: string
  ) => {
    setCurrentPage(page);
    if (page === "products") {
      const targetSub = subItem || activeSubProduct || "digital-marketing";
      setActiveSubProduct(targetSub);
      window.location.hash = `products/${targetSub}`;
    } else if (page === "services") {
      const targetSub = (subItem || activeSubService || "managed-bi") as any;
      setActiveSubService(targetSub);
      window.location.hash = `services/${targetSub}`;
    } else if (page === "consulting") {
      const targetSub = (subItem || activeSubConsulting || "bi-consulting") as any;
      setActiveSubConsulting(targetSub);
      window.location.hash = `consulting/${targetSub}`;
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenDemo = () => {
    handlePageChange("contact");
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case "home":
        return <HomeView onPageChange={handlePageChange} onOpenDemo={handleOpenDemo} />;
      case "products":
        return (
          <ProductsView
            activeSubProduct={activeSubProduct}
            onSubProductChange={(sub) => handlePageChange("products", sub)}
            onOpenDemo={handleOpenDemo}
          />
        );
      case "pricing":
        return <PricingView onOpenDemo={handleOpenDemo} onNavigateToSub={handlePageChange} />;
      case "services":
        return (
          <ServicesView
            activeSubService={activeSubService}
            onSubServiceChange={(sub) => handlePageChange("services", sub)}
            onOpenDemo={handleOpenDemo}
          />
        );
      case "consulting":
        return (
          <ConsultingView
            activeSubConsulting={activeSubConsulting}
            onSubConsultingChange={(sub) => handlePageChange("consulting", sub)}
            onOpenDemo={handleOpenDemo}
          />
        );
      case "contact":
        return <ContactView />;
      default:
        return <HomeView onPageChange={handlePageChange} onOpenDemo={handleOpenDemo} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-gray-900 font-sans selection:bg-brand-orange/20 selection:text-brand-orange antialiased flex flex-col justify-between">
      <div>
       
        <Navbar
          currentPage={currentPage}
          onPageChange={handlePageChange}
          onOpenDemo={handleOpenDemo}
        />

        <main className="relative z-10">
          {renderActivePage()}
        </main>
      </div>

    
      <Footer onPageChange={handlePageChange} />

    
      <ChatbotWidget
        currentPage={currentPage}
        activeSubProduct={activeSubProduct}
        activeSubService={activeSubService}
        activeSubConsulting={activeSubConsulting}
      />
    </div>
  );
}
