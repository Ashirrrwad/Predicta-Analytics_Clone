import React from "react";
import { 
  Workflow, 
  ShieldAlert, 
  Share2, 
  Layers, 
  Clock, 
  Terminal, 
  Cpu, 
  Lock, 
  UserCheck, 
  Activity, 
  Zap, 
  Database
} from "lucide-react";

interface AzureDataFactoryViewProps {
  onOpenDemo: () => void;
}

export default function AzureDataFactoryView({ onOpenDemo }: AzureDataFactoryViewProps) {
  
  const keyFeatures = [
    {
      title: "Unified Data Pipelines",
      desc: "Azure Data Factory enables seamless integration of data from multiple sources. Design and orchestrate complex ETL workflows with ease, consolidating your data into a unified view.",
      icon: Workflow
    },
    {
      title: "Scalable and Secure",
      desc: "Leverage the scalability and security of the Azure cloud. Process vast amounts of data efficiently and securely, ensuring your data pipelines can grow alongside your business demands.",
      icon: Lock
    },
    {
      title: "Hybrid Data Movement",
      desc: "Facilitate hybrid data integration across on-premises and cloud environments. Azure Data Factory offers connectors to various data stores, ensuring flexibility in your data strategy.",
      icon: Share2
    }
  ];

  const industries = [
    {
      title: "Retail & E-Commerce",
      desc: "Connect point-of-sale systems, website analytics, and inventory data to create personalised experiences and improve stock management."
    },
    {
      title: "Healthcare & Life Sciences",
      desc: "Securely consolidate patient data from multiple systems and unlock insights through compliant analytics tools."
    },
    {
      title: "Financial Services",
      desc: "Automate daily reporting, improve fraud detection & maintain compliance with regulatory standards all powered by a governed data pipeline."
    }
  ];

  const synapseBullets = [
    "Flexible compute and storage scaling",
    "Support for advanced SQL-based modelling",
    "Enterprise-level security and compliance built-in",
    "Seamless loading of data from Azure Data Factory",
    "Integration with Power BI for dashboard creation"
  ];

  const processSteps = [
    {
      title: "Real-Time Data Processing",
      desc: "Utilise Azure Stream Analytics for real-time data processing, allowing your business to respond swiftly to critical insights. Real-time analytics empower you to make proactive decisions and enhance customer experiences.",
      icon: Clock
    },
    {
      title: "Machine Learning Integration",
      desc: "Enhance your data analytics by integrating Azure Machine Learning. Build, train, and deploy predictive models that augment your decision-making with AI-driven insights.",
      icon: Cpu
    },
    {
      title: "Intuitive Visualisation and Reporting",
      desc: "Harness the power of Microsoft Power BI seamlessly integrated with Azure Analytics. Create compelling visualisations and intuitive reports that translate complex data into meaningful insights.",
      icon: Layers
    },
    {
      title: "Robust Data Governance",
      desc: "Establish and maintain robust data governance policies with Azure. Ensure compliance with regulatory standards while maintaining the accuracy and privacy of your data.",
      icon: UserCheck
    },
    {
      title: "Secure Your Data",
      desc: "Azure’s comprehensive security features protect your data at rest and in transit. Implement role-based access control and data encryption to safeguard your business intelligence assets.",
      icon: Lock
    },
    {
      title: "Training & Support",
      desc: "Our expert team provides training and support to ensure your workforce is proficient in utilising Azure Data Factory and Analytics. Empower your team to harness the full potential of your data strategy.",
      icon: Zap
    }
  ];

  const capabilities = [
    "Azure Purview for data cataloging and lineage",
    "RBAC and VNet integration",
    "Key Vault for managing sensitive credentials",
    "Azure Monitor for real-time performance tracking"
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* hero*/}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 lg:p-16 shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
              Azure Data Factory & Analytics
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] tracking-tight leading-none">
              Seamless Data Integration with Azure Data Factory
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              Whether you need to modernise your data warehouse, automate your pipelines, or build a smarter analytics foundation, we tailor end-to-end strategies that transform your data into actionable insight.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="brand-button text-white px-6 py-3.5 rounded text-xs font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                Talk to a ADF Expert
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="w-full max-w-sm aspect-video sm:aspect-square bg-[#1A1A1A] rounded-2xl p-6 text-white flex flex-col justify-between shadow-2xl relative border border-gray-800">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[10px] font-mono text-brand-orange">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse" />
                  <span>AZURE_PIPELINE_ORCHESTRATOR v1.2</span>
                </div>
                <div className="h-px bg-white/15" />
                <div className="space-y-2 text-xs font-mono text-gray-400">
                  <p className="text-white font-bold">&gt;_ Orchestration Status:</p>
                  <p>✔ Connected: On-Prem SQL Server</p>
                  <p>✔ Active: Azure Synapse Data Lake</p>
                  <p>✔ Pipeline Load: 28.4 GB/s - Normal</p>
                </div>
              </div>
              <div className="p-3 bg-brand-orange/10 border border-brand-orange/20 rounded-xl flex items-center justify-between text-[11px] font-bold text-brand-orange">
                <span>HYBRID SYNC SECURE</span>
                <span>SOC2 SAFE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*  Key Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {keyFeatures.map((feat, i) => (
          <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl hover:border-brand-orange/30 transition-all shadow-xs space-y-4">
            <div className="w-10 h-10 bg-brand-orange/5 text-brand-orange rounded-xl flex items-center justify-center">
              <feat.icon className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-black text-sm text-[#1A1A1A] leading-tight">
              {feat.title}
            </h3>
            <p className="text-gray-400 text-xs leading-relaxed font-medium">
              {feat.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Industries We Support */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl text-[#1A1A1A] tracking-tight uppercase">
            Industries We Support
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-md mx-auto">
            Powering governed data pipelines and real-time operations across complex commercial sectors.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl space-y-3 relative overflow-hidden">
              <span className="absolute top-0 right-0 text-[64px] font-mono font-black text-[#F7F7F7] select-none leading-none -mt-4 mr-2">
                0{i + 1}
              </span>
              <h3 className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-wider relative z-10">
                {ind.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed font-medium relative z-10">
                {ind.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Backbone of Scalable Analytics */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-gray-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-orange font-mono font-black text-[10px] tracking-widest uppercase bg-brand-orange/20 px-3.5 py-1 rounded-full inline-block">
              Azure SQL Data Warehouse
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
              The Backbone of Scalable Analytics
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-medium">
              Azure SQL Data Warehouse is a high-performance, cloud-based storage solution for big data analytics. Now part of Azure Synapse, its built to support heavy data workloads and complex queries.
            </p>
            <p className="text-brand-orange text-xs font-bold leading-normal">
              If you are moving from legacy platforms like SQL Server or Oracle, we will help you transition smoothly with minimal downtime.
            </p>
          </div>
          <div className="lg:col-span-5 bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">Features & Benefits</h4>
            <ul className="space-y-3">
              {synapseBullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-xs text-gray-300 font-bold">
                  <span className="text-brand-orange shrink-0">✔</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Process: Advanced Analytics with Azure Services */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight uppercase">
            Advanced Analytics with Azure Services
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-md mx-auto">
            Our end-to-end framework ensures absolute engineering correctness and scalability.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl hover:border-brand-orange/20 transition-all shadow-xs space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 bg-brand-orange/5 text-brand-orange rounded-xl flex items-center justify-center">
                  <step.icon className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-black text-sm text-[#1A1A1A] leading-tight">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>
              <div className="pt-2 text-[10px] font-mono font-bold text-brand-orange uppercase">
                AZURE CORE SUITE
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Capabilities */}
      <div className="bg-white border border-gray-100 p-8 sm:p-12 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-wider block">Enhanced Capabilities</span>
          <h3 className="font-display font-black text-xl sm:text-2xl text-[#1A1A1A] uppercase tracking-tight">
            Predicta Analytics Extension Services
          </h3>
          <div className="space-y-4 text-xs font-medium text-gray-500">
            <div>
              <p className="font-bold text-[#1A1A1A] text-sm uppercase font-mono tracking-wide text-brand-orange">Real-Time Data Processing</p>
              <p className="mt-1 leading-relaxed">With tools like Azure Event Hubs and IoT Hub, we build solutions that let you act on data as it happens not after the fact.</p>
            </div>
            <div className="h-px bg-gray-100 my-2" />
            <div>
              <p className="font-bold text-[#1A1A1A] text-sm uppercase font-mono tracking-wide text-brand-orange">AI & ML Ready</p>
              <p className="mt-1 leading-relaxed">We embed Azure Machine Learning into your workflows so you can predict customer churn, forecast demand, or detect anomalies all without manual effort.</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 bg-[#F7F7F7] p-6 rounded-2xl space-y-3">
          <h4 className="text-xs font-black text-[#1A1A1A] uppercase tracking-wider">Predicta Core Implementations:</h4>
          <ul className="space-y-3">
            {capabilities.map((cap, i) => (
              <li key={i} className="flex items-center space-x-2 text-xs font-bold text-gray-700">
                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0 animate-pulse" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/*Get Started Action Banner */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-gray-800 text-center space-y-6">
        <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl" />
        <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight max-w-lg mx-auto">
          Get Started with Azure Data Factory & Analytics
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-medium">
          We work closely with your organisation to develop solutions catered to your specific needs. Whether it’s optimising existing data workflows or developing new analytics capabilities, we tailor our services to drive your success.
        </p>
        <div className="max-w-2xl mx-auto p-4 bg-white/5 rounded-xl border border-white/10 text-[10px] leading-relaxed text-gray-400 font-medium text-left">
          <span className="font-black text-brand-orange uppercase block mb-1">★ LICENSE NOTICE</span>
          Individual users can access Power BI free of cost to develop reports and dashboards and self-publish them. However, for those looking for on-premises data management solution will have to take the paid version to access all functionalities.
        </div>
        <div className="pt-2">
          <button
            onClick={onOpenDemo}
            className="brand-button text-white px-8 py-3 rounded text-xs font-bold uppercase tracking-wider shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
          >
            Request Free Assessment
          </button>
        </div>
      </div>

    </div>
  );
}
