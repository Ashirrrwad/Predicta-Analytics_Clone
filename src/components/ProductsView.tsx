import React from "react";
import DigitalMarketingView from "./DigitalMarketingView";
import SeoReportingView from "./SeoReportingView";
import EcommerceAnalyticsView from "./EcommerceAnalyticsView";
import FinancialAnalyticsView from "./FinancialAnalyticsView";
import PpcReportingView from "./PpcReportingView";
import SocialMediaReportingView from "./SocialMediaReportingView";
import WhiteLabelSeoView from "./WhiteLabelSeoView";

interface ProductsViewProps {
  activeSubProduct: string;
  onSubProductChange: (sub: string) => void;
  onOpenDemo: () => void;
}

export default function ProductsView({
  activeSubProduct,
  onSubProductChange,
  onOpenDemo,
}: ProductsViewProps) {
  
  const tabs = [
    { id: "digital-marketing", label: "DM Overview" },
    { id: "ecommerce", label: "E-Commerce" },
    { id: "finance", label: "Finance" },
    { id: "seo-reporting", label: "SEO Overview" },
    { id: "ppc", label: "PPC Ads" },
    { id: "social", label: "Social" },
    { id: "white-label", label: "White Label SEO" },
  ];

  const renderActiveView = () => {
    switch (activeSubProduct) {
      case "digital-marketing":
        return <DigitalMarketingView onOpenDemo={onOpenDemo} onNavigateToSub={onSubProductChange} />;
      case "seo-reporting":
        return <SeoReportingView onOpenDemo={onOpenDemo} onNavigateToSub={onSubProductChange} />;
      case "ecommerce":
        return <EcommerceAnalyticsView onOpenDemo={onOpenDemo} />;
      case "finance":
        return <FinancialAnalyticsView onOpenDemo={onOpenDemo} />;
      case "ppc":
        return <PpcReportingView onOpenDemo={onOpenDemo} />;
      case "social":
        return <SocialMediaReportingView onOpenDemo={onOpenDemo} />;
      case "white-label":
        return <WhiteLabelSeoView onOpenDemo={onOpenDemo} />;
      default:
        return <DigitalMarketingView onOpenDemo={onOpenDemo} onNavigateToSub={onSubProductChange} />;
    }
  };

  return (
    <div className="bg-[#F7F7F7] min-h-screen pt-28 pb-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="border border-[#1A1A1A] rounded-2xl p-1.5 bg-white overflow-x-auto scrollbar-none shadow-xs">
          <div className="flex space-x-1.5 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeSubProduct === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSubProductChange(tab.id)}
                  className={`px-6 py-2.5 rounded-xl text-[11px] font-black transition-all uppercase tracking-widest cursor-pointer focus:outline-none ${
                    isActive
                      ? "bg-[#1A1A1A] text-white shadow-sm"
                      : "text-gray-400 hover:text-gray-700 bg-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {renderActiveView()}
      </div>

      <section className="py-16 bg-white border-t border-gray-100 mt-12 rounded-3xl max-w-7xl mx-auto overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <h2 className="font-display font-black text-2xl text-[#1A1A1A]">Engineered for Ultimate Execution Speeds</h2>
            <p className="text-xs text-gray-400 font-medium">Under the hood, Predicta powers federated pipelines that eliminate manual spreadsheet assembly altogether.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-gray-100 hover:border-brand-orange/30 transition-all duration-300">
              <div className="w-10 h-10 bg-orange-50 text-brand-orange rounded-lg flex items-center justify-center mb-4 font-bold font-mono">01</div>
              <h3 className="font-bold text-xs text-[#1A1A1A] mb-2 uppercase tracking-wider">Dynamic Ingestion Routing</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">Automatic extraction layer queries source data warehouses concurrently, applying delta-sync limits to prevent network rate blocks.</p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-150 hover:border-brand-orange/30 transition-all duration-300">
              <div className="w-10 h-10 bg-orange-50 text-brand-orange rounded-lg flex items-center justify-center mb-4 font-bold font-mono">02</div>
              <h3 className="font-bold text-xs text-[#1A1A1A] mb-2 uppercase tracking-wider">Predicta-Formula Synthesizer</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">Express cross-source logic like Customer Acquisition Cost relative to Gross Margin in unified SQL declarations without custom server scripts.</p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-150 hover:border-brand-orange/30 transition-all duration-300">
              <div className="w-10 h-10 bg-orange-50 text-brand-orange rounded-lg flex items-center justify-center mb-4 font-bold font-mono">03</div>
              <h3 className="font-bold text-xs text-[#1A1A1A] mb-2 uppercase tracking-wider">Encrypted VPC Storage</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">Every workspace operates on completely isolated compute containers. Raw API keys are kept safe with KMS envelope encryption.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
