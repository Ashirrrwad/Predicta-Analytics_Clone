import React from "react";
import { 
  Cpu, 
  Layers, 
  Compass, 
  Activity, 
  Workflow, 
  Settings, 
  Gauge, 
  LifeBuoy, 
  Check, 
  Terminal,
  Database
} from "lucide-react";

interface AzureDatabricksViewProps {
  onOpenDemo: () => void;
}

export default function AzureDatabricksView({ onOpenDemo }: AzureDatabricksViewProps) {
  
  const whyChooseUs = [
    {
      title: "AI & Machine Learning Expertise",
      desc: "Our team brings deep experience in designing and deploying advanced AI and machine learning solutions on Azure Databricks. We help you move from data exploration to predictive analytics, enabling smarter business decisions and automation at scale.",
      icon: Cpu
    },
    {
      title: "Efficient Interface & Dashboard Development",
      desc: "Transform complex data into clear, actionable insights. We design and implement intuitive dashboards and interfaces, seamlessly integrating Databricks with Microsoft Power BI and other visualisation tools to empower your teams with real-time analytics.",
      icon: Layers
    },
    {
      title: "Comprehensive Scoping & Architecture Setup",
      desc: "Every successful data project starts with a robust foundation. We work closely with your stakeholders to define project scope, architect secure and scalable Databricks environments, and ensure seamless integration with your existing data landscape.",
      icon: Compass
    },
    {
      title: "Proactive Monitoring & Ongoing Support",
      desc: "Our commitment doesn’t end at deployment. We provide continuous monitoring, performance optimisation, and dedicated support to ensure your Databricks environment runs smoothly and delivers ongoing value to your business.",
      icon: Activity
    }
  ];

  const services = [
    {
      title: "AI/ML Model Development & Deployment",
      desc: "Build, train, and operationalise machine learning models tailored to your business needs.",
      icon: Cpu
    },
    {
      title: "Custom Dashboard & Interface Design",
      desc: "Create interactive dashboards and reporting solutions for real-time, data-driven decision-making.",
      icon: Layers
    },
    {
      title: "Data Pipeline Architecture & Implementation",
      desc: "Design and implement robust data pipelines for seamless data ingestion, transformation, and analytics.",
      icon: Workflow
    },
    {
      title: "Environment Setup & Security Configuration",
      desc: "Establish secure, scalable, and compliant Databricks environments aligned with your IT strategy.",
      icon: Settings
    },
    {
      title: "Performance Monitoring & Optimisation",
      desc: "Proactive monitoring, resource optimisation, and troubleshooting to maximise performance.",
      icon: Gauge
    },
    {
      title: "Ongoing Support & Maintenance",
      desc: "Dedicated support to ensure business continuity and continuous improvement.",
      icon: LifeBuoy
    }
  ];

  const industries = [
    "FMCG",
    "Retail",
    "Financial Services",
    "Manufacturing",
    "E-Commerce",
    "Healthcare"
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* hero */}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 lg:p-16 shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
              Azure Databricks Consulting Services
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] tracking-tight leading-none uppercase">
              Modern Data Architecture on Azure Databricks
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              We specialize in the planning, setup, and deployment of scalable Spark and Delta Lake environments. Our team bridges the gap between deep data engineering and real-time board-ready visualizations.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="brand-button text-white px-6 py-3.5 rounded text-xs font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                Book Databricks Consultation
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Databricks architecture design box */}
            <div className="w-full max-w-sm aspect-video sm:aspect-square bg-[#1A1A1A] rounded-2xl p-6 text-white flex flex-col justify-between shadow-2xl relative border border-gray-800">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[10px] font-mono text-brand-orange">
                  <span>★ SPARK CORE CLUSTER (ACTIVE)</span>
                  <span className="animate-ping font-extrabold text-brand-yellow">●</span>
                </div>
                <div className="h-[1px] bg-white/10" />
                <div className="space-y-2 text-xs font-mono text-gray-400">
                  <p className="font-bold text-white">&gt;_ Delta Lake Lineage:</p>
                  <p>• Bronze: raw_sales_stream.parquet</p>
                  <p>• Silver: filtered_cleansed_transactions</p>
                  <p>• Gold: agg_kpi_direct_power_bi</p>
                </div>
              </div>
              <div className="p-3 bg-brand-orange/10 border border-brand-orange/20 rounded-xl text-[10px] text-brand-orange font-bold font-mono">
                REFERENCE ARCHITECTURE FOR SCALABLE DATA & AI
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl text-[#1A1A1A] tracking-tight uppercase">
            Why Choose Predicta Analytics for Azure Databricks?
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-sm mx-auto">
            Deep functional competence in advanced modeling and scalable workspace setups.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whyChooseUs.map((item, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-xs space-y-3 hover:border-brand-orange/30 transition-all">
              <div className="w-10 h-10 bg-brand-orange/5 text-brand-orange rounded-xl flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-black text-sm text-[#1A1A1A] leading-tight">
                {item.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/*  Azure Databricks Services */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight uppercase">
            Our Azure Databricks Services
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-sm mx-auto">
            Full-lifecycle engineering support from planning to secure deployment.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      {/* Industries We Serve */}
      <div className="space-y-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl text-[#1A1A1A] tracking-tight uppercase">
            Industries We Serve
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {industries.map((ind, i) => (
            <div key={i} className="bg-white border border-gray-100 p-5 rounded-xl text-center shadow-xs hover:scale-105 transition-transform">
              <p className="font-sans font-black text-xs text-[#1A1A1A] uppercase tracking-wider">
                {ind}
              </p>
              <div className="w-4 h-1 bg-brand-orange mx-auto mt-2 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/*CTA Box */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-gray-800 text-center space-y-6">
        <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl" />
        <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight max-w-lg mx-auto">
          Partner with Predicta Analytics
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-medium">
          Whether you’re just starting your data journey or looking to optimise your existing Azure Databricks environment, Predicta Analytics is your trusted partner for innovation, efficiency, and business growth. Our team combines technical expertise with industry knowledge to deliver solutions that drive real results.
        </p>
        <div className="pt-2">
          <button
            onClick={onOpenDemo}
            className="brand-button text-white px-8 py-3.5 rounded text-xs font-bold uppercase tracking-wider shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
          >
            Connect with our lead architects
          </button>
        </div>
      </div>

    </div>
  );
}
