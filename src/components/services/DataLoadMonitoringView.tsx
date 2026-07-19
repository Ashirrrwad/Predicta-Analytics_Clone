import React, { useState } from "react";
import { Check, ArrowRight, Layers, Cpu, Shield, Activity, HelpCircle, Layout, Sparkles, Send, CheckCircle2, Award } from "lucide-react";

interface DataLoadMonitoringViewProps {
  onOpenDemo: () => void;
}

export default function DataLoadMonitoringView({ onOpenDemo }: DataLoadMonitoringViewProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const coreFeatures = [
    {
      title: "Azure Data Factory & Databricks Job Monitoring",
      desc: "Continuous 24/7 monitoring of all scheduled pipelines & notebooks. Proactive tracking of data load progress across environments."
    },
    {
      title: "Continuous Improvement & Best Practices Advisory (Recommended Add-On)",
      desc: "Periodic environment reviews and optimisation recommendations. Guidance on cost management in Azure (compute/storage optimisations). Security & compliance checks for data pipelines. Adoption of new Azure BI innovations and features."
    },
    {
      title: "Daily Status Reporting",
      desc: "Consolidated daily health reports of all data loads. Transparency on success/failure status and SLA adherence. Executive-ready summaries for quick decision-making."
    },
    {
      title: "Performance Tuning & Runtime Optimisation",
      desc: "Ongoing analysis of pipeline runtimes, resource consumption, and bottlenecks. Performance tuning to improve efficiency and reduce compute costs. Implementation of best practices for scalable and maintainable data workloads."
    },
    {
      title: "Job Failure Alerts & Resolution",
      desc: "Real-time alerting and notification in case of job or pipeline failures. Root-cause diagnosis and first-line resolution to minimise business disruption. Escalation workflows for critical or recurring issues."
    }
  ];

  const scopeGrid = [
    {
      title: "Data Pipeline Execution Monitoring",
      items: ["Pipeline Tracking", "Real-Time Alerts", "Performance Insights", "Data Reliability"]
    },
    {
      title: "Data Quality and Load Validation",
      items: ["Data Validation", "Automated Checks", "Reconciliation", "Quality Scoring"]
    },
    {
      title: "Centralized Monitoring Dashboard",
      items: ["Unified Dashboard", "KPI Visibility", "Interactive Insights", "Operational Reporting"]
    },
    {
      title: "Notification and Alerting Framework",
      items: ["Proactive Alerts", "Multi-Channel Notifications", "Severity-Based Alerts", "Smart Escalation"]
    },
    {
      title: "Audit, Logging, and Compliance Tracking",
      items: ["Comprehensive Logging", "Audit Trails", "Metadata Retention", "Full Traceability"]
    },
    {
      title: "SLA and Performance Management",
      items: ["SLA Management", "Performance Monitoring", "Failure Analysis", "KPI Reporting"]
    },
    {
      title: "Technical Support and Continuous Improvement",
      items: ["Expert Assistance", "Optimization Advisory", "Health Checks", "Continuous Enhancement"]
    }
  ];

  return (
    <div className="animate-in fade-in duration-300">
      
      {/* 1. Hero Section */}
      <section className="relative bg-white pt-20 pb-20 border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-brand-orange font-bold tracking-[0.2em] text-[10px] uppercase bg-brand-orange/10 px-3.5 py-1 rounded-full inline-block border border-brand-orange/15 animate-pulse duration-[3000ms]">
              Microsoft Azure BI Ecosystem
            </span>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-none">
              Data Load <br />
              <span className="text-brand-orange">Monitoring & Resolution</span>
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto font-semibold leading-relaxed pt-2">
              At Predicta Analytics, we understand that your business depends on reliable, timely and accurate data flows. Our Data Load Monitoring & Issue Resolution Managed Service ensures your Microsoft Azure BI ecosystem – including Azure Data Factory and Databricks – runs seamlessly, so you can focus on insights instead of interruptions.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={onOpenDemo}
                className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Get Monitoring Support</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
            {coreFeatures.map((feat, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-150 flex flex-col justify-between hover:border-brand-orange/20 transition-all">
                <div className="space-y-3">
                  <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-[#1A1A1A] leading-snug">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded">
              PIPELINE OUTCOMES
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Scope of Data Load Monitoring
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              End-to-End Data Load Monitoring & Resolution: Ensure 99.9% data pipeline reliability through proactive load monitoring and rapid issue resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {scopeGrid.map((sc, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-150 space-y-4 hover:shadow-md transition-all">
                <h4 className="font-display font-bold text-xs sm:text-sm text-[#1A1A1A] border-b border-gray-100 pb-3 leading-tight">
                  {sc.title}
                </h4>
                <ul className="space-y-2 text-[11px] font-bold text-gray-600">
                  {sc.items.map((it, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Plans that grow with your workflow
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm font-semibold">
              Choose the perfect plan for your data operations
            </p>

            <div className="flex items-center justify-center space-x-3 pt-4">
              <span className="text-xs font-bold text-gray-400">Save 0% on yearly plans</span>
              <div className="bg-gray-100 p-1 rounded-xl inline-flex border border-gray-200">
                <button
                  onClick={() => setBillingCycle("monthly")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                    billingCycle === "monthly" ? "bg-white text-[#1A1A1A] shadow-xs" : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle("yearly")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                    billingCycle === "yearly" ? "bg-white text-[#1A1A1A] shadow-xs" : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col justify-between hover:border-brand-orange/30 hover:shadow-lg transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gray-300" />
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                  ESSENTIAL
                </span>
                <h3 className="font-display font-black text-lg text-[#1A1A1A] mt-3">Essential</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">Perfect for small datasets</p>

                <div className="my-6">
                  <div className="flex items-baseline">
                    <span className="text-2xl sm:text-3xl font-black text-[#1A1A1A]">
                      {billingCycle === "monthly" ? "₹62,625" : "₹601,203"}
                    </span>
                    <span className="text-xs text-gray-400 font-mono font-bold ml-1">
                      {billingCycle === "monthly" ? "/month" : "/year"}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-mono mt-2 font-bold">
                    {billingCycle === "monthly" ? "or ₹ 601,203 /year" : "billed annually"}
                  </p>
                </div>

                <button
                  onClick={onOpenDemo}
                  className="w-full bg-[#1A1A1A] text-white hover:bg-black font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer mb-6"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="h-px bg-gray-100 my-4" />

                <div className="space-y-3">
                  <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider">What you get:</p>
                  <ul className="space-y-2 text-[11px] font-bold text-gray-600">
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Monitoring Coverage up to 25* pipeline/Jobs (1 pipeline ≤ 10* nodes)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Basic alerts for job failures</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Incident Resolution: Restart + manual fix</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Daily reporting summary</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Governance & Advisory: Runbook + basic report</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>SLA Response in 6 hours*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>SLA Resolution in 16 hours*</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col justify-between hover:border-brand-orange/30 hover:shadow-lg transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-orange" />
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-0.5 rounded border border-brand-orange/15">
                  ADVANCED
                </span>
                <h3 className="font-display font-black text-lg text-[#1A1A1A] mt-3">Advanced</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">For growing data teams</p>

                <div className="my-6">
                  <div className="flex items-baseline">
                    <span className="text-2xl sm:text-3xl font-black text-[#1A1A1A]">
                      {billingCycle === "monthly" ? "₹93,938" : "₹901,804"}
                    </span>
                    <span className="text-xs text-gray-400 font-mono font-bold ml-1">
                      {billingCycle === "monthly" ? "/month" : "/year"}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-mono mt-2 font-bold">
                    {billingCycle === "monthly" ? "or ₹ 901,804 /year" : "billed annually"}
                  </p>
                </div>

                <button
                  onClick={onOpenDemo}
                  className="w-full bg-brand-orange text-white hover:bg-brand-orange/95 font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer mb-6"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="h-px bg-gray-100 my-4" />

                <div className="space-y-3">
                  <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider">What you get:</p>
                  <ul className="space-y-2 text-[11px] font-bold text-gray-600">
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Monitoring Coverage up to 50* pipeline/Jobs (1 pipeline ≤ 10* nodes)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Real‑time alerts + SLA routing alerts for Job Failure</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Incident Resolution: Full root‑cause analysis & fix</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Daily + monthly reporting</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Governance & Advisory: Monthly review session</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Performance Tuning: Pipeline & runtime optimization</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Response in 4 hours*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Resolution in 12 hours*</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1A1A] text-white rounded-2xl border border-transparent p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-orange text-white text-[8px] font-mono font-bold tracking-widest px-3 py-1.5 uppercase rounded-bl-xl">
                MOST POPULAR
              </div>
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-orange" />
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/20 px-2.5 py-0.5 rounded">
                  PREMIUM
                </span>
                <h3 className="font-display font-black text-lg text-white mt-3">Premium</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">For large scale operations</p>

                <div className="my-6">
                  <div className="flex items-baseline">
                    <span className="text-2xl sm:text-3xl font-black text-white">
                      {billingCycle === "monthly" ? "₹125,347" : "₹1,203,330"}
                    </span>
                    <span className="text-xs text-gray-400 font-mono font-bold ml-1">
                      {billingCycle === "monthly" ? "/month" : "/year"}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-mono mt-2 font-bold">
                    {billingCycle === "monthly" ? "or ₹ 1,203,330 /year" : "billed annually"}
                  </p>
                </div>

                <button
                  onClick={onOpenDemo}
                  className="w-full bg-brand-orange text-white hover:bg-brand-orange/95 font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer mb-6"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="h-px bg-white/10 my-4" />

                <div className="space-y-3">
                  <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider">What you get:</p>
                  <ul className="space-y-2 text-[11px] font-bold text-gray-200">
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Monitoring Coverage up to 75* pipeline/Jobs (1 pipeline ≤ 10* nodes)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>AI‑based anomaly alerts for Job Failure</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Incident Resolution: Automated remediation framework</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Daily + monthly + quarterly reporting</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Governance & Advisory: Monthly review session</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Performance Tuning: Pipeline & runtime optimization</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Response in 2 hours*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Resolution in 8 hours*</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

          <div className="bg-gray-50 rounded-2xl border border-gray-150 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto mt-12">
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-[#1A1A1A]">Need a bespoke solution?</h4>
              <p className="text-xs text-gray-400 font-medium">Talk to the team for a tailored plan. *Conditions apply to all plans.</p>
            </div>
            <button
              onClick={onOpenDemo}
              className="bg-[#1A1A1A] hover:bg-black text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all inline-flex items-center space-x-2 shrink-0 cursor-pointer"
            >
              <span>Contact sales</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="font-display font-black text-xl sm:text-2xl text-[#1A1A1A]">
              Scope Matrix
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              Compare features across support plans for complete transparent operations
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-150 font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Feature</th>
                    <th className="py-4 px-6 text-center">Essential</th>
                    <th className="py-4 px-6 text-center">Advanced</th>
                    <th className="py-4 px-6 text-center">Premium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-600">
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Azure Data Factory Monitoring</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Performance Tuning</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Databricks Job Monitoring</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Automated Alerts & Dashboards</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Incident Response & Restart</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Root Cause Analysis</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Performance Optimization</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Cost & Runtime Advisory</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">24x7 Monitoring</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">SLA Resolution (Critical)</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Monthly Review Meetings</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Predictive/AI-based Monitoring</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Governance & Security Audits</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">SLA Response (Critical)</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded">
                BENEFITS TO YOUR BUSINESS
              </span>
              <h3 className="font-display font-black text-2xl text-[#1A1A1A]">
                Key Benefits to Your Business
              </h3>
              <ul className="space-y-4 text-xs font-semibold text-gray-600">
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-[10px]">✓</span>
                  <span>Reduced downtime through proactive monitoring & rapid resolution frameworks.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-[10px]">✓</span>
                  <span>Increased transparency with weekly and daily structured health alerts.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-[10px]">✓</span>
                  <span>Optimised compute and storage costs via runtime performance tuning.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-[10px]">✓</span>
                  <span>Future-ready environments with continuous expert security advisory.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-[10px]">✓</span>
                  <span>Total peace of mind knowing your critical general ledger jobs are active.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded">
                ONBOARDING ROADMAP
              </span>
              <h3 className="font-display font-black text-2xl text-[#1A1A1A]">
                Our Support Onboarding Plan
              </h3>
              
              <div className="space-y-4">
                {[
                  { step: "01", title: "Assess", desc: "Evaluate your existing Azure BI setup — including Data Factory and Databricks — to identify gaps, dependencies, and optimization opportunities." },
                  { step: "02", title: "Onboard", desc: "Integrate Predicta’s monitoring framework into your Azure environment, configure job alerts, and establish automated health checks for all data pipelines." },
                  { step: "03", title: "Monitor & Resolve", desc: "Continuously monitor pipeline executions and notebooks, detect failures in real time, and ensure rapid issue resolution to maintain uninterrupted data flow." },
                  { step: "04", title: "Optimize", desc: "Analyze job runtimes, performance metrics, and resource usage to fine-tune workloads — improving efficiency and reducing compute costs." },
                  { step: "05", title: "Report & Review", desc: "Deliver daily and monthly reports with SLA insights, performance trends, and strategic recommendations for continuous improvement." }
                ].map((s, idx) => (
                  <div key={idx} className="flex items-start space-x-4 bg-gray-50 p-4 rounded-xl border border-gray-150">
                    <span className="font-mono text-brand-orange font-black text-sm">{s.step}</span>
                    <div>
                      <h5 className="font-bold text-xs text-[#1A1A1A]">{s.title}</h5>
                      <p className="text-[11px] text-gray-500 font-medium mt-1 leading-normal">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
