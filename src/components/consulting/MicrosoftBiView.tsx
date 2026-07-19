import React from "react";
import { 
  Building, 
  Workflow, 
  Layers, 
  Milestone, 
  FileSpreadsheet, 
  ShieldCheck, 
  Briefcase, 
  PieChart, 
  Database, 
  Sparkles,
  Cpu
} from "lucide-react";

interface MicrosoftBiViewProps {
  onOpenDemo: () => void;
}

export default function MicrosoftBiView({ onOpenDemo }: MicrosoftBiViewProps) {
  
  const advantages = [
    {
      title: "Industry-Leading Expertise",
      desc: "Our team brings deep functional and domain knowledge, having successfully delivered BI solutions for leading organisations in multiple sectors. We understand the unique challenges and opportunities within your industry, ensuring our solutions are both relevant and impactful.",
      icon: Building
    },
    {
      title: "Agile Delivery Framework",
      desc: "Our proven delivery framework combines best practices with agile methodologies, ensuring rapid deployment, flexibility, and continuous improvement. We work closely with your teams to deliver solutions that evolve with your business.",
      icon: Workflow
    },
    {
      title: "Microsoft BI Technology Specialists",
      desc: "We specialise in the Microsoft BI ecosystem, offering end-to-end consulting and implementation services across Azure Synapse, Azure Fabric, Power BI, and Azure BI Data Warehouses.",
      icon: ShieldCheck
    }
  ];

  const subTechs = [
    { title: "Azure Synapse Analytics", desc: "Seamless integration, advanced analytics, and scalable data warehousing." },
    { title: "Azure Fabric", desc: "Unified data management and analytics for modern enterprises." },
    { title: "Microsoft Power BI", desc: "Interactive dashboards, real-time reporting, and actionable insights." },
    { title: "Azure BI & Data Warehousing", desc: "Robust, secure, and scalable data platforms for all your business needs." }
  ];

  const services = [
    { title: "BI Strategy & Roadmap", desc: "Define a clear vision and actionable plan for your BI journey, aligned with your business goals." },
    { title: "Data Architecture & Modelling", desc: "Design scalable, secure, and high-performance data architectures using Microsoft Azure and Power BI." },
    { title: "Dashboard & Report Development", desc: "Build interactive dashboards and reports that provide real-time insights and drive informed decision-making." },
    { title: "Data Integration & ETL", desc: "Seamlessly integrate data from multiple sources, ensuring accuracy and consistency across your organisation." },
    { title: "Advanced Analytics & AI", desc: "Unlock predictive insights and automate decision processes with advanced analytics and machine learning." },
    { title: "Managed BI Services", desc: "Ongoing support, optimisation, and enhancement of your BI environment to maximise value." }
  ];

  const industries = [
    "FMCG",
    "Retail & E-Commerce",
    "Manufacturing",
    "Finance & Insurance",
    "Mid Size Enterprise"
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. Hero */}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 lg:p-16 shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
              Microsoft BI Consulting
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] tracking-tight leading-none uppercase">
              Transform Your Data into Business Value
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              Partner with Predicta Analytics to harness the power of Microsoft BI technologies and turn your data into a strategic asset. Whether you’re starting your BI journey or looking to optimise existing systems, our experts are here to help.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="brand-button text-white px-6 py-3.5 rounded text-xs font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                Book a Microsoft BI Consultation
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Styled schematic block */}
            <div className="w-full max-w-sm aspect-video sm:aspect-square bg-[#1A1A1A] rounded-2xl p-6 text-white flex flex-col justify-between shadow-2xl border border-gray-800">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[10px] font-mono text-brand-orange">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
                  <span>MS_BI_DEPLOYMENT_ACTIVE</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="space-y-1.5 text-xs font-mono text-gray-400">
                  <p className="font-bold text-white uppercase tracking-tight">Active Schematics:</p>
                  <p>✔ SQL Server Gateway Sync</p>
                  <p>✔ Synapse Schema Compilations</p>
                  <p>✔ Power BI Pro Workspaces</p>
                </div>
              </div>
              <div className="p-3 bg-brand-orange/10 border border-brand-orange/20 rounded-xl text-[10px] text-brand-orange font-bold font-mono">
                MS BI CONSULTING SERVICE ACCREDITED
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Predicta Analytics? */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl text-[#1A1A1A] tracking-tight uppercase">
            Why Choose Predicta Analytics?
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-sm mx-auto">
            Decades of combined engineering experience in the Microsoft BI ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {advantages.map((adv, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-xs space-y-3 flex flex-col justify-between hover:border-brand-orange/30 transition-all">
              <div className="space-y-3">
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
              <div className="text-[10px] font-mono font-bold text-brand-orange">
                SECURE FRAMEWORK
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {subTechs.map((tech, i) => (
            <div key={i} className="bg-[#F7F7F7] border border-gray-100 p-5 rounded-2xl space-y-1.5">
              <h4 className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-tight">
                {tech.title}
              </h4>
              <p className="text-gray-400 text-[11px] leading-relaxed font-medium">
                {tech.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Our BI Consulting Services list */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight uppercase">
            Our BI Consulting Services
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-sm mx-auto">
            We provide tactical guidance across all stages of data modeling and roadmap planning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-xs hover:border-brand-orange/20 transition-all space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                <h3 className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-wider">
                  {svc.title}
                </h3>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed font-medium">
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/*Industries We Support */}
      <div className="space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl text-[#1A1A1A] tracking-tight uppercase">
            Industries We Support
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-md mx-auto">
            Our Microsoft BI consulting services are used by clients in sectors where accuracy, reporting consistency, and compliance are essential. Each solution is customised to the reporting language of the specific industry.
          </p>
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

      {/*Big Data and Advanced Analytics Architecture Box */}
      <div className="bg-white border border-gray-100 p-8 sm:p-12 rounded-3xl space-y-6 text-center">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-black text-brand-orange uppercase tracking-widest block">BIG DATA AND ADVANCED ANALYTICS BI ARCHITECTURE</span>
          <h3 className="font-display font-black text-lg sm:text-xl text-[#1A1A1A] uppercase tracking-tight">
            BI Architecture - Balanced, Scalable, Cost Efficient for Growth
          </h3>
        </div>
        <div className="p-6 bg-[#F7F7F7] rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
          <div className="p-4 bg-white rounded-xl border border-gray-100 space-y-2">
            <h4 className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-wider text-brand-orange">BI Consulting</h4>
            <p className="text-gray-400 text-[11px] font-medium leading-relaxed">Defining custom roadmaps, staging environments, and data lineage mapping safely.</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-gray-100 space-y-2">
            <h4 className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-wider text-brand-orange">Large Scale Analytics</h4>
            <p className="text-gray-400 text-[11px] font-medium leading-relaxed">Deploying complex serverless Spark engines, Synapse SQL databases, and machine learning structures.</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-gray-100 space-y-2">
            <h4 className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-wider text-brand-orange">MS BI Consulting</h4>
            <p className="text-gray-400 text-[11px] font-medium leading-relaxed">Structuring complete gateway connections to hybrid servers and direct-query reporting.</p>
          </div>
        </div>
      </div>

      {/*CTA */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-gray-800 text-center space-y-6">
        <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl" />
        <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight max-w-lg mx-auto">
          Ready to Unlock Actionable Insights?
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-medium">
          Contact us today to schedule a free consultation and discover how Predicta Analytics can accelerate your business intelligence transformation.
        </p>
        <div className="pt-2">
          <button
            onClick={onOpenDemo}
            className="brand-button text-white px-8 py-3.5 rounded text-xs font-bold uppercase tracking-wider shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
          >
            Schedule Free Consultation
          </button>
        </div>
      </div>

    </div>
  );
}
