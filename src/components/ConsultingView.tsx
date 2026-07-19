import React from "react";
import BiConsultingView from "./consulting/BiConsultingView";
import AzureDataFactoryView from "./consulting/AzureDataFactoryView";
import AzureDatabricksView from "./consulting/AzureDatabricksView";
import MicrosoftBiView from "./consulting/MicrosoftBiView";
import MicrosoftFabricView from "./consulting/MicrosoftFabricView";
import PowerBiView from "./consulting/PowerBiView";

type SubConsultingType = "bi-consulting" | "azure-data-factory" | "azure-databricks" | "microsoft-bi" | "microsoft-fabric" | "power-bi";

interface ConsultingViewProps {
  activeSubConsulting: SubConsultingType;
  onSubConsultingChange: (sub: SubConsultingType) => void;
  onOpenDemo: () => void;
}

export default function ConsultingView({
  activeSubConsulting,
  onSubConsultingChange,
  onOpenDemo,
}: ConsultingViewProps) {
  
  const tabs: { id: SubConsultingType; label: string }[] = [
    { id: "bi-consulting", label: "BI Consulting" },
    { id: "azure-data-factory", label: "Azure Data Factory" },
    { id: "azure-databricks", label: "Azure Databricks" },
    { id: "microsoft-bi", label: "Microsoft BI" },
    { id: "microsoft-fabric", label: "Microsoft Fabric" },
    { id: "power-bi", label: "Power BI" },
  ];

  const renderActiveView = () => {
    switch (activeSubConsulting) {
      case "bi-consulting":
        return <BiConsultingView onOpenDemo={onOpenDemo} />;
      case "azure-data-factory":
        return <AzureDataFactoryView onOpenDemo={onOpenDemo} />;
      case "azure-databricks":
        return <AzureDatabricksView onOpenDemo={onOpenDemo} />;
      case "microsoft-bi":
        return <MicrosoftBiView onOpenDemo={onOpenDemo} />;
      case "microsoft-fabric":
        return <MicrosoftFabricView onOpenDemo={onOpenDemo} />;
      case "power-bi":
        return <PowerBiView onOpenDemo={onOpenDemo} />;
      default:
        return <BiConsultingView onOpenDemo={onOpenDemo} />;
    }
  };

  return (
    <div className="bg-[#F7F7F7] min-h-screen pt-28 pb-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="border border-[#1A1A1A] rounded-2xl p-1.5 bg-white overflow-x-auto scrollbar-none shadow-xs">
          <div className="flex space-x-1.5 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeSubConsulting === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSubConsultingChange(tab.id)}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {renderActiveView()}
      </div>

    </div>
  );
}
