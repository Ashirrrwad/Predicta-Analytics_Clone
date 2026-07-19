import React, { useState } from "react";
import { Check, ArrowRight, HelpCircle, Shield, Sparkles, Mail, Send, CheckCircle2, TrendingUp, Cpu, Flame } from "lucide-react";
// @ts-ignore
import pricingIllustration from "../assets/images/pricing_illustration_1784360086856.jpg";

interface PricingViewProps {
  onOpenDemo: () => void;
  onNavigateToSub?: (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact", subItem?: string) => void;
}

export default function PricingView({ onOpenDemo, onNavigateToSub }: PricingViewProps) {
  const [activeTab, setActiveTab] = useState<"bi" | "predicta">("bi");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const tagMapping: Record<string, "bi-helpdesk" | "data-load-monitoring" | "power-bi"> = {
    "BI Helpdesk": "bi-helpdesk",
    "Data Loading and Monitoring": "data-load-monitoring",
    "PowerBI": "power-bi"
  };

  const handleTagClick = (tag: string) => {
    if (onNavigateToSub) {
      const subService = tagMapping[tag];
      if (subService) {
        onNavigateToSub("services", subService);
      }
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setIsSubmitted(true);
      localStorage.setItem("predicta_early_access_email", email);
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pt-24 pb-20 animate-in fade-in duration-300">
      
      <section className="relative overflow-hidden pt-12 pb-8 bg-white border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808001_1px,transparent_1px),linear-gradient(to_bottom,#80808001_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <span className="text-brand-orange font-bold tracking-[0.2em] text-[10px] uppercase bg-brand-orange/10 px-3 py-1 rounded-full inline-block mb-3">
            Predicta Pricing
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-[#1A1A1A] tracking-tight leading-none mb-4">
            Flexible & Transparent <span className="text-brand-orange">Plans</span>
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm max-w-xl mx-auto font-medium leading-relaxed mb-8">
            Tailored analytics operations engineered to support small setups, high-growth startups, and multi-tenant enterprise workflows.
          </p>

          <div className="inline-flex bg-gray-100 p-1 rounded-xl max-w-md w-full border border-gray-200/50">
            <button
              onClick={() => setActiveTab("bi")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer focus:outline-none ${
                activeTab === "bi"
                  ? "bg-white text-brand-orange shadow-md border border-gray-100"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>Business Intelligence</span>
            </button>
            <button
              onClick={() => setActiveTab("predicta")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer focus:outline-none ${
                activeTab === "predicta"
                  ? "bg-[#1A1A1A] text-white shadow-md border border-black/10"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Sparkles className="w-4 h-4 text-brand-orange shrink-0 animate-pulse" />
              <span>Predicta Analytics</span>
            </button>
          </div>

        </div>
      </section>

      {activeTab === "bi" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16 animate-in fade-in duration-300">
          
          <div className="text-center space-y-3">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Plans that grow with your workflow
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm max-w-lg mx-auto font-medium">
              Choose the perfect plan for your business needs
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {["BI Helpdesk", "Data Loading and Monitoring", "PowerBI"].map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTagClick(tag)}
                  className="bg-white hover:bg-brand-orange/5 hover:border-brand-orange/30 hover:text-brand-orange active:scale-95 transition-all px-3 py-1 rounded-full text-[10px] font-mono font-bold text-gray-500 border border-gray-200 cursor-pointer focus:outline-none flex items-center space-x-1"
                >
                  <span>⚡</span>
                  <span>{tag}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center space-x-3 pt-6">
              <span className="text-xs font-bold text-gray-400">Save 0% on yearly plans</span>
              <div className="bg-gray-150 p-1 rounded-xl inline-flex border border-gray-200">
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Essential */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col justify-between hover:border-brand-orange/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gray-300" />
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                  STARTER LEVEL
                </span>
                <h3 className="font-display font-black text-xl text-[#1A1A1A] mt-3">Essential</h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Small BI operation</p>
                
                {/* Price Display */}
                <div className="my-6">
                  <div className="flex items-baseline">
                    <span className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">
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
                  className="w-full bg-[#1A1A1A] text-white hover:bg-black font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm mb-6"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="h-px bg-gray-100 my-4" />

                {/* Features List */}
                <div className="space-y-3.5">
                  <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">What you get:</p>
                  <ul className="space-y-2.5 text-xs font-semibold text-gray-600">
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Incident Volume upto 10* per month</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Change Request Hours 10* hrs</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Support Window 8x5*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Functional Support Basic Q&A + L1</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Monthly Governance Review</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>SLA Response in 2 hours*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>SLA Resolution in 16 hours*</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-50 text-[11px] text-gray-400 font-medium italic leading-relaxed">
                Ideal for small teams, supporting up to 25 users with reliable core business operations.
              </div>
            </div>

            {/* Advance */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col justify-between hover:border-brand-orange/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-orange" />
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-0.5 rounded border border-brand-orange/10">
                  GROWTH ENGINE
                </span>
                <h3 className="font-display font-black text-xl text-[#1A1A1A] mt-3">Advance</h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Best for growing busniess</p>
                
                {/* Price Display */}
                <div className="my-6">
                  <div className="flex items-baseline">
                    <span className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">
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
                  className="w-full bg-brand-orange text-white hover:bg-brand-orange/95 font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-brand-orange/10 mb-6"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="h-px bg-gray-100 my-4" />

                {/* Features List */}
                <div className="space-y-3.5">
                  <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">What you get:</p>
                  <ul className="space-y-2.5 text-xs font-semibold text-gray-600">
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Incident Volume upto 20* per month</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Change Request Hours 20* hrs</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Support Window 12x5*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Functional Support Advanced DAX & visual help</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Proactive Monitoring Dataset/Gateway health</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Quarterly Governance Review</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Response in 1 hours*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Resolution in 12 hours*</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-50 text-[11px] text-gray-400 font-medium italic leading-relaxed">
                Designed for growing businesses, supporting up to 50 users with enhanced flexibility and performance.
              </div>
            </div>

            {/*  Premium */}
            <div className="bg-[#1A1A1A] text-white rounded-2xl border border-transparent p-6 sm:p-8 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-brand-orange text-white text-[8px] font-mono font-bold tracking-widest px-3 py-1.5 uppercase rounded-bl-xl flex items-center space-x-1 shadow-lg">
                <Flame className="w-2.5 h-2.5 text-yellow-300 fill-yellow-300" />
                <span>MOST POPULAR</span>
              </div>
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-orange" />
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/20 px-2.5 py-0.5 rounded">
                  ENTERPRISE CAPABLE
                </span>
                <h3 className="font-display font-black text-xl text-white mt-3">Premium</h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Best for large operation</p>
                
                {/* Price Display */}
                <div className="my-6">
                  <div className="flex items-baseline">
                    <span className="text-3xl sm:text-4xl font-black text-white">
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
                  className="w-full bg-brand-orange text-white hover:bg-brand-orange/95 font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-brand-orange/20 mb-6"
                >
                  <span>Get started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="h-px bg-white/10 my-4" />

                {/* Features List */}
                <div className="space-y-3.5">
                  <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">What you get:</p>
                  <ul className="space-y-2.5 text-xs font-semibold text-gray-200">
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Incident Volume upto 30* per month</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Change Request Hours 30* hrs</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Support Window 16x5*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Functional Support Complex integration/Fabric-level support</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Proactive Monitoring Automated trend detection (AI)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Monthly + strategic session Governance Review</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Response in 30 minutes*</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>SLA Resolution in 8 hours*</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 text-[11px] text-gray-400 font-medium italic leading-relaxed">
                Built for large teams, supporting up to 75 users with advanced support and enterprise-level scalability.
              </div>
            </div>

          </div>

          <div className="bg-white rounded-2xl border border-gray-150 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-[#1A1A1A]">Need a bespoke solution?</h4>
              <p className="text-xs text-gray-400 font-medium">Talk to the team for a tailored plan. *Conditions apply to all plans.</p>
            </div>
            <button
              onClick={onOpenDemo}
              className="bg-[#1A1A1A] hover:bg-[#2A2A2A] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all inline-flex items-center space-x-2 shrink-0 cursor-pointer focus:outline-none"
            >
              <span>Contact sales</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-4xl mx-auto pt-8">
            <div className="text-center space-y-2 mb-8">
              <h3 className="font-display font-black text-xl text-[#1A1A1A]">Scope matrix</h3>
              <p className="text-xs text-gray-400 font-medium">Compare capabilities across all business intelligence support scopes</p>
            </div>
            
            <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm">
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
                  <tbody className="divide-y divide-gray-100 text-xs">
                    <tr className="hover:bg-gray-50/50">
                      <td className="py-4 px-6 font-semibold text-[#1A1A1A]">Knowledge Base & Documentation</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="py-4 px-6 font-semibold text-[#1A1A1A]">User Onboarding / Training</td>
                      <td className="py-4 px-6 text-center text-gray-300 font-bold text-base">–</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="py-4 px-6 font-semibold text-[#1A1A1A]">Escalation Management</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="py-4 px-6 font-semibold text-[#1A1A1A]">Reporting & Insights</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="py-4 px-6 font-semibold text-[#1A1A1A]">Governance & Security</td>
                      <td className="py-4 px-6 text-center text-gray-300 font-bold text-base">–</td>
                      <td className="py-4 px-6 text-center text-gray-300 font-bold text-base">–</td>
                      <td className="py-4 px-6 text-center text-emerald-600 font-bold text-base">✔</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      )}

      {activeTab === "predicta" && (
        <div className="max-w-4xl mx-auto px-4 mt-12 animate-in fade-in duration-300">
          
          <div className="relative overflow-hidden bg-[#1A1A1A] rounded-3xl border border-white/5 shadow-2xl p-8 sm:p-12 text-white">
            
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-brand-yellow/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-5 relative bg-white/5 border border-white/10 rounded-2xl p-2 shadow-xl overflow-hidden flex items-center justify-center">
                <img 
                  src={pricingIllustration} 
                  alt="Pricing early access Illustration" 
                  className="w-full h-auto rounded-xl object-cover opacity-90 hover:opacity-100 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="lg:col-span-7 text-left space-y-6">
                
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 bg-brand-orange/20 border border-brand-orange/30 px-4 py-1.5 rounded-full">
                    <Sparkles className="w-4 h-4 text-brand-orange animate-spin duration-1000" />
                    <span className="text-[10px] font-mono font-extrabold tracking-[0.2em] uppercase text-brand-orange">
                      EXCLUSIVE EARLY ACCESS
                    </span>
                  </div>
                  <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight pt-2">
                    We’re Almost There
                  </h2>
                  <p className="text-brand-orange font-mono font-black tracking-widest text-base sm:text-xl uppercase">
                    Coming Soon!
                  </p>
                </div>

                <div className="w-16 h-1 bg-brand-orange rounded-full" />

                <p className="text-gray-300 text-xs sm:text-sm font-medium leading-relaxed">
                  We are putting the final touches on our lightning-fast federated data visualization and multi-touch advertising ledger sync. Get in line to unlock exclusive priority benefits.
                </p>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left">
                  <p className="text-[9px] font-mono font-bold tracking-widest text-brand-orange uppercase mb-3.5">
                    Early Adopter Privileges
                  </p>
                  <ul className="space-y-3.5 text-xs">
                    <li className="flex items-center space-x-3 text-gray-200">
                      <span className="w-5 h-5 rounded-full bg-brand-orange/10 border border-brand-orange/25 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-brand-orange" />
                      </span>
                      <span className="font-semibold">Unlock full platform access</span>
                    </li>
                    <li className="flex items-center space-x-3 text-gray-200">
                      <span className="w-5 h-5 rounded-full bg-brand-orange/10 border border-brand-orange/25 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-brand-orange" />
                      </span>
                      <span className="font-semibold">Priority onboarding & support</span>
                    </li>
                    <li className="flex items-center space-x-3 text-gray-200">
                      <span className="w-5 h-5 rounded-full bg-brand-orange/10 border border-brand-orange/25 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-brand-orange" />
                      </span>
                      <span className="font-semibold">Be part of shaping the product</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2">
                  {!isSubmitted ? (
                    <form onSubmit={handleSubscribe} className="space-y-3">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-1">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email to reserve a spot..."
                            className="w-full bg-[#2A2A2A] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs font-medium placeholder-gray-500 focus:outline-none focus:border-brand-orange transition-all text-white"
                          />
                        </div>
                        <button
                          type="submit"
                          className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all inline-flex items-center justify-center space-x-2 shrink-0 cursor-pointer shadow-lg shadow-brand-orange/15 focus:outline-none"
                        >
                          <span>Join Waitlist</span>
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] text-gray-500 font-medium">
                        No credit card required. We value your privacy and spam-free inbox strictly.
                      </p>
                    </form>
                  ) : (
                    <div className="bg-brand-orange/10 border border-brand-orange/20 rounded-2xl p-6 text-center space-y-2 animate-in zoom-in duration-300">
                      <CheckCircle2 className="w-10 h-10 text-brand-orange mx-auto animate-bounce" />
                      <h4 className="font-display font-black text-sm text-white">You're on the list!</h4>
                      <p className="text-xs text-gray-300 leading-relaxed max-w-xs mx-auto font-medium">
                        Thank you for joining. We have successfully registered <span className="text-brand-orange font-bold font-mono">{email}</span> for priority access slots. Keep an eye on your inbox!
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="text-[10px] font-mono text-gray-400 underline hover:text-white pt-2 block mx-auto focus:outline-none"
                      >
                        Register another email
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>

        </div>
      )}

      <section className="max-w-4xl mx-auto mt-16 px-4">
        <div className="p-6 bg-white rounded-2xl border border-gray-150 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0 text-emerald-600">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-[#1A1A1A] tracking-wide">SOC2 Compliance Audit Assurance</h4>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed font-medium">
              We never host or store credential records in cleartext. All extraction connections execute through verified OAuth proxies utilizing mutual TLS handshakes.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
