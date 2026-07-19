import React, { useState } from "react";
import { Check, ArrowRight, Layout, ShieldCheck, Zap, TrendingUp, HelpCircle, Activity } from "lucide-react";

interface PowerBiViewProps {
  onOpenDemo: () => void;
}

export default function PowerBiView({ onOpenDemo }: PowerBiViewProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const highlights = [
    { title: "Accelerate Adoption", desc: "Support business users with custom workspaces, dashboards, and easy interactive reports." },
    { title: "Strengthen Governance", desc: "Ensure secure access, row-level security (RLS), compliance, and workspace deployment best practices." },
    { title: "Optimize Performance", desc: "Improve dashboard loading speeds, query diagnostics, and reduce data gateway refresh bottlenecks." },
    { title: "Maximize ROI", desc: "Get maximum value out of your Power BI Pro/Premium license capacities and Azure resources." }
  ];

  const scopeSections = [
    {
      title: "Monitoring & Administration",
      desc: "Proactive monitoring of Power BI Service, gateways, and workspace usage. Licensing management & capacity utilization reporting. User onboarding/offboarding & access provisioning."
    },
    {
      title: "Issue Resolution & Support",
      desc: "Handling DAX errors, failed refreshes, and broken data models. Helpdesk support for frontline business users. Query optimization and troubleshooting slow reports."
    },
    {
      title: "Performance Optimization",
      desc: "Data model tuning (star schema, aggregations, partitions). Improving large dataset performance. Optimizing refresh schedules and AI-driven insights."
    },
    {
      title: "Governance & Security",
      desc: "Workspace governance framework and role-based access. Data security compliance checks. Standards for naming, versioning, and publishing."
    },
    {
      title: "Adoption & Continuous Improvement",
      desc: "Training & enablement for business users. Usage adoption reports: track who uses what dashboards. Advisory on new Power BI features & roadmap alignment."
    }
  ];

  return (
    <div className="animate-in fade-in duration-300">
      
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-20 border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-brand-orange font-bold tracking-[0.2em] text-[10px] uppercase bg-brand-orange/10 px-3.5 py-1 rounded-full inline-block border border-brand-orange/15 animate-pulse duration-[3000ms]">
              Power BI Certified Architects
            </span>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-none">
              Power BI <br />
              <span className="text-brand-orange">Managed Services</span>
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto font-semibold leading-relaxed pt-2">
              Power BI empowers organizations with self-service analytics — but without the right monitoring, governance, and optimization, environments can become costly, inconsistent, and difficult to scale.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={onOpenDemo}
                className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Request Power BI Support</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mt-12">
            {highlights.map((h, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-150 hover:border-brand-orange/20 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <Layout className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-[#1A1A1A] leading-tight">
                    {h.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                    {h.desc}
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
              ADMINISTRATION & SECURITY
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Service Scope (What We Provide)
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              Our Power BI Managed Services cover the complete analytical lifecycle, ensuring reliable dashboard deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {scopeSections.map((scope, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-150 hover:shadow-md transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange shrink-0 font-mono text-xs font-bold">
                    0{idx + 1}
                  </div>
                  <h4 className="font-display font-bold text-sm text-[#1A1A1A]">{scope.title}</h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">{scope.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Support Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Plans that grow with your workflow
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm font-semibold">
              Choose the perfect plan for your Power BI managed services
            </p>

            <div className="flex items-center justify-center space-x-3 pt-4">
              <span className="text-xs font-bold text-gray-400">Save 0% on yearly plans</span>
              <div className="bg-gray-100 p-1 rounded-xl inline-flex border border-gray-200">
                <button
                  onClick={() => setBillingCycle("monthly")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                    billingCycle === "monthly" ? "bg-white text-[#1A1A1A]" : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle("yearly")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                    billingCycle === "yearly" ? "bg-white text-[#1A1A1A]" : "text-gray-400 hover:text-gray-700"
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
                <p className="text-xs text-gray-400 font-semibold mt-1">Perfect for core operations</p>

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
                      <span>Incident Volume: upto 10* per month</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Change Request Hours: 10* hrs</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Support Window: 8x5*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Functional Support: Basic Q&A + L1 help</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Monthly Governance Review Session</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>SLA Response in 2 hours*</span>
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
                <p className="text-xs text-gray-400 font-semibold mt-1">Best for growing business</p>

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
                      <span>Incident Volume: upto 20* per month</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Change Request Hours: 20* hrs</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Support Window: 12x5*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Functional Support: Advanced DAX & visual help</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Proactive Monitoring: Dataset/Gateway health</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Quarterly Governance Review</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Response in 1 hour*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Resolution in 8 hours*</span>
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
                <p className="text-xs text-gray-400 font-semibold mt-1">For scaling enterprise</p>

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
                      <span>Incident Volume: upto 35* per month</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Change Request Hours: 40* hrs</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Support Window: 24x7*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Functional Support: Dedicated architect advisory</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Proactive Monitoring: Complete workspace audit</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>Quarterly Governance & Security Audit</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Response in 30 mins*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Resolution in 4 hours*</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      <section className="py-16 bg-[#F8F9FA] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="font-display font-black text-xl sm:text-2xl text-[#1A1A1A]">
              Power BI Scope Comparison Matrix
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              A transparent breakdown of direct operations, deployment assistance, and gateway configurations.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-150 font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Capability / Focus</th>
                    <th className="py-4 px-6 text-center">Essential</th>
                    <th className="py-4 px-6 text-center">Advanced</th>
                    <th className="py-4 px-6 text-center">Premium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-600">
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Frontline Incident Management (L1)</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">DAX & Visual Optimization (L2)</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Gateway Health & Schedule Syncs</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Row-Level Security (RLS) Configuration</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Workspace Tenant Governance Framework</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Strategic Architecture Advisory</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      {/* 5. How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              How it works
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              Our 5-step transition methodology ensures low-risk onboarding and optimized operation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">01</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Assess</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Understand existing workspace reports, database gateways, license capacities, and current bottlenecks.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">02</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Onboard</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Configure tenant monitoring dashboards, secure credentials, and set up SLA communication channels.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">03</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Monitor & Optimize</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Actively audit user activity logs, dataset refresh runtimes, and optimize core DAX bottlenecks.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">04</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Review & Enhance</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Conduct scheduled monthly review sessions, recommend compliance security tweaks, and deploy minor visual upgrades.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">05</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Report & Evolve</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Prepare comprehensive monthly reports, provide strategic scale roadmaps, and assist user enablement training.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
