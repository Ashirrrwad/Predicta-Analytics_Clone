import React from "react";
import ManagedBiView from "./services/ManagedBiView";
import WebDevelopmentView from "./services/WebDevelopmentView";
import WebMaintenanceView from "./services/WebMaintenanceView";
import DataLoadMonitoringView from "./services/DataLoadMonitoringView";
import BiHelpdeskView from "./services/BiHelpdeskView";
import PowerBiView from "./services/PowerBiView";

type SubServiceType = "managed-bi" | "web-development" | "web-maintenance" | "data-load-monitoring" | "bi-helpdesk" | "power-bi";

interface ServicesViewProps {
  activeSubService: SubServiceType;
  onSubServiceChange: (sub: SubServiceType) => void;
  onOpenDemo: () => void;
}

export default function ServicesView({
  activeSubService,
  onSubServiceChange,
  onOpenDemo,
}: ServicesViewProps) {
  
  const tabs: { id: SubServiceType; label: string }[] = [
    { id: "managed-bi", label: "Managed BI Services" },
    { id: "web-development", label: "Website Development" },
    { id: "web-maintenance", label: "Website Maintenance" },
    { id: "data-load-monitoring", label: "Data Load Monitoring" },
    { id: "bi-helpdesk", label: "BI Helpdesk & BAU" },
    { id: "power-bi", label: "Power BI Managed" },
  ];

  const renderActiveView = () => {
    switch (activeSubService) {
      case "managed-bi":
        return <ManagedBiView onOpenDemo={onOpenDemo} onSubServiceChange={onSubServiceChange} />;
      case "web-development":
        return <WebDevelopmentView onOpenDemo={onOpenDemo} />;
      case "web-maintenance":
        return <WebMaintenanceView onOpenDemo={onOpenDemo} />;
      case "data-load-monitoring":
        return <DataLoadMonitoringView onOpenDemo={onOpenDemo} />;
      case "bi-helpdesk":
        return <BiHelpdeskView onOpenDemo={onOpenDemo} />;
      case "power-bi":
        return <PowerBiView onOpenDemo={onOpenDemo} />;
      default:
        return <ManagedBiView onOpenDemo={onOpenDemo} onSubServiceChange={onSubServiceChange} />;
    }
  };

  return (
    <div className="bg-[#F7F7F7] min-h-screen pt-28 pb-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="border border-[#1A1A1A] rounded-2xl p-1.5 bg-white overflow-x-auto scrollbar-none shadow-xs">
          <div className="flex space-x-1.5 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeSubService === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSubServiceChange(tab.id)}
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

    </div>
  );
}
