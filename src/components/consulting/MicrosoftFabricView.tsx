import React from "react";
import { 
  Sparkles, 
  Layers, 
  Workflow, 
  Activity, 
  Cpu, 
  Network, 
  TrendingUp, 
  ShieldAlert, 
  FolderOpen, 
  Compass, 
  Database
} from "lucide-react";

interface MicrosoftFabricViewProps {
  onOpenDemo: () => void;
}

export default function MicrosoftFabricView({ onOpenDemo }: MicrosoftFabricViewProps) {
  
  const advantages = [
    {
      title: "Unparalleled Technical Expertise",
      desc: "Our team of certified Microsoft professionals has hands-on experience in architecting and deploying complex Microsoft Fabric environments. We understand how to seamlessly integrate Fabric with your existing data systems, ensuring a smooth transition and rapid time-to-value.",
      icon: Compass
    },
    {
      title: "Accelerated Value with Proven Frameworks",
      desc: "We don’t start from scratch. Our team utilises proprietary deployment frameworks and accelerators to fast-track your Fabric implementation. This reduces setup time and minimises risk, allowing your business to unlock insights sooner.",
      icon: Workflow
    },
    {
      title: "Comprehensive, Customised Scoping",
      desc: "We believe every business is unique. We conduct deep-dive scoping sessions to understand your specific data challenges and business objectives. We then design a tailored Fabric roadmap that aligns with your IT strategy and drives measurable outcomes.",
      icon: Layers
    },
    {
      title: "Ongoing Support & Continuous Optimisation",
      desc: "Our relationship doesn’t end at launch. We provide proactive monitoring, performance tuning, and 24/7 support to ensure your Microsoft Fabric environment remains secure, cost-effective, and aligned with your evolving needs.",
      icon: Activity
    }
  ];

  const services = [
    { title: "Fabric Strategy & Roadmap", desc: "Build a clear, phased roadmap for Fabric adoption, tailored to your budget and objectives.", icon: Compass },
    { title: "OneLake Implementation & Migration", desc: "Consolidate your data into a unified, secure OneLake environment, eliminating data silos.", icon: Network },
    { title: "Custom Lakehouse & Warehouse Setup", desc: "Design and implement high-performance Lakehouses or Warehouses using Fabric’s serverless compute.", icon: Database },
    { title: "Real-Time Analytics & Stream Integration", desc: "Set up real-time pipelines to ingest, process, and analyze streaming data as it happens.", icon: Activity },
    { title: "Synapse Data Science & AI Integration", desc: "Operationalise machine learning models and embed AI-driven insights directly into your reporting.", icon: Cpu },
    { title: "Continuous Training, Governance & Support", desc: "Empower your teams with hands-on training while establishing robust data governance policies.", icon: Sparkles }
  ];

  const industries = [
    "Consumer Goods (FMCG)",
    "Retail",
    "Insurance & Banking",
    "Energy & Utilities",
    "Healthcare"
  ];

  const onelakeBullets = [
    "Single, central repository for all enterprise data",
    "Zero duplication of data with shortcuts",
    "Governed, secure, role-level access control",
    "Open Delta Parquet format for ultimate flexibility",
    "Automatic integration with all Fabric tools and Power BI"
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* Hero */}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 lg:p-16 shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
              Microsoft Fabric Consulting
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] tracking-tight leading-none uppercase">
              Unlock the True Power of Microsoft Fabric
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              We guide enterprise teams in unifying multi-cloud lakehouses, configuring serverless endpoints, and establishing SaaS-centric analytics with OneDrive ease.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="brand-button text-white px-6 py-3.5 rounded text-xs font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                Request Fabric Assessment
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Fabric OneLake logical design card */}
            <div className="w-full max-w-sm aspect-video sm:aspect-square bg-[#1A1A1A] rounded-2xl p-6 text-white flex flex-col justify-between shadow-2xl border border-gray-800">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[10px] font-mono text-brand-orange">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse" />
                  <span>ONELAKE_FABRIC_ENGINE_ONLINE</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="space-y-1.5 text-xs font-mono text-gray-400">
                  <p className="font-bold text-white uppercase tracking-tight">Logical Synapse Nodes:</p>
                  <p>✔ Delta Lakehouse Tables (Delta Parquet)</p>
                  <p>✔ Synapse Spark notebooks (pySpark)</p>
                  <p>✔ Direct Lake semantic models active</p>
                </div>
              </div>
              <div className="p-3 bg-brand-orange/10 border border-brand-orange/20 rounded-xl text-[10px] text-brand-orange font-bold font-mono">
                UNIFIED MICROSOFT FABRIC STACK ARCHITECTURE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*Why Choose Us Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl text-[#1A1A1A] tracking-tight uppercase">
            Why Choose Predicta Analytics for Microsoft Fabric?
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-sm mx-auto">
            Leveraging native SaaS capabilities to construct lightning-fast direct lake reporting.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((adv, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl hover:border-brand-orange/30 transition-all shadow-xs space-y-3">
              <div className="w-10 h-10 bg-brand-orange/5 text-brand-orange rounded-xl flex items-center justify-center">
                <adv.icon className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-black text-sm text-[#1A1A1A] leading-tight">
                {adv.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed font-medium">
                {adv.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/*OneLake Deep Dive Banner */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-gray-800">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-[10px] font-mono font-black text-brand-orange bg-brand-orange/20 px-3 py-1 rounded-full uppercase tracking-wider inline-block">OneLake Concept</span>
          <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
            OneLake: The Single Source of Truth for Your Enterprise
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-medium">
            Microsoft Fabric introduces OneLake, a single, unified logical data lake designed to eliminate data silos and act as your enterprise’s absolute source of truth. Built on standard Delta Parquet format, OneLake allows different business units and teams to work on the exact same data without duplicating files or writing complex ETL pipelines.
          </p>
        </div>
        <div className="lg:col-span-5 bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
          <h4 className="text-xs font-black text-brand-orange uppercase tracking-wider">OneLake benefits:</h4>
          <ul className="space-y-3">
            {onelakeBullets.map((bullet, i) => (
              <li key={i} className="flex items-start space-x-2 text-xs text-gray-300 font-bold">
                <span className="text-brand-orange shrink-0">✔</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Our Microsoft Fabric Services list */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight uppercase">
            Our Microsoft Fabric Services
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-sm mx-auto">
            Strategic scoping and seamless deployment modules catered to high-load organizations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl hover:border-brand-orange/20 transition-all shadow-xs space-y-3">
              <div className="w-10 h-10 bg-[#F7F7F7] text-gray-700 rounded-xl flex items-center justify-center">
                <svc.icon className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-black text-sm text-[#1A1A1A] leading-tight">
                {svc.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed font-medium">
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/*Industries We Serve */}
      <div className="space-y-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl text-[#1A1A1A] tracking-tight uppercase">
            Industries We Serve
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {industries.map((ind, i) => (
            <div key={i} className="bg-white border border-gray-100 p-5 rounded-xl text-center shadow-xs">
              <p className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-wider leading-tight">
                {ind}
              </p>
              <div className="w-4 h-1 bg-brand-orange mx-auto mt-2 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/*Action CTA Banner */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-gray-800 text-center space-y-6">
        <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl" />
        <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight max-w-lg mx-auto">
          Unified, AI-Driven Data Future
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-medium">
          Ready to simplify your data operations and scale your analytics with Microsoft Fabric? Whether you’re exploring Fabric for the first time or looking to optimise your current setup, Predicta Analytics has the expertise to guide you.
        </p>
        <div className="pt-2">
          <button
            onClick={onOpenDemo}
            className="brand-button text-white px-8 py-3.5 rounded text-xs font-bold uppercase tracking-wider shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
          >
            Contact us today for a free scoping session
          </button>
        </div>
      </div>

    </div>
  );
}
