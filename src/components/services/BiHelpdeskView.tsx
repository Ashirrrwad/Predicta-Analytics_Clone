import React, { useState } from "react";
import { Check, ArrowRight, HelpCircle, Activity, Sparkles, Send, Layout, ShieldAlert } from "lucide-react";

interface BiHelpdeskViewProps {
  onOpenDemo: () => void;
}

export default function BiHelpdeskView({ onOpenDemo }: BiHelpdeskViewProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const highlights = [
    { title: "Faster Resolution", desc: "Dedicated frontline support for incidents, system errors, and adhoc business queries." },
    { title: "Consistent Reporting", desc: "Ensure your BI dashboards, data models, and scheduled reports run without disruption." },
    { title: "User Empowerment", desc: "Assistance with functional queries, custom report navigation, and smart DAX calculations." },
    { title: "Business Continuity", desc: "Routine BAU checks, user onboarding/offboarding, and metadata updates managed in the background." }
  ];

  const scopeCards = [
    {
      title: "Incident & Issue Management",
      desc: "Ticket-based resolution support. User access, permissions, and login assistance. Troubleshooting report/dashboard errors."
    },
    {
      title: "User Support & Functional Queries",
      desc: "Guidance on using Power BI dashboards and reports. Help with ad-hoc requests, calculations, and filters. Creating knowledgebase/guides for business users."
    },
    {
      title: "BAU (Business-As-Usual) Operations",
      desc: "Routine data checks and reconciliations. Change incorporation in existing reports (e.g., new KPIs, attributes). Report distribution scheduling and updates."
    },
    {
      title: "Enhancements & Continuous Improvement",
      desc: "Minor enhancements in reports and dashboards. Monitoring performance issues in Power BI Service. Recommendations for adoption of new Microsoft BI features."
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
              Continuous BAU & Operations
            </span>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-none">
              BI Helpdesk & <br />
              <span className="text-brand-orange">BAU Support</span>
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto font-semibold leading-relaxed pt-2">
              Modern BI platforms don’t stop at deployment — users need continuous support to maximize value. From quick fixes to functional guidance, Predicta Analytics provides a reliable safety net for your data & reporting ecosystem.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={onOpenDemo}
                className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Get Helpdesk Support</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mt-12">
            {highlights.map((h, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-150 hover:border-brand-orange/20 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <HelpCircle className="w-5 h-5" />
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
              HELP DESK CHANNELS
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Scope of BI Helpdesk & BAU Services
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              Our Helpdesk covers the full Azure BI & Microsoft Analytics stack, keeping user analytics friction-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {scopeCards.map((sc, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-150 hover:shadow-md transition-all flex items-start gap-5">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange shrink-0 font-mono text-xs font-bold">
                  {idx + 1}
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-sm text-[#1A1A1A]">{sc.title}</h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">{sc.desc}</p>
                </div>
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
              Choose the perfect plan for your BI support needs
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
                <p className="text-xs text-gray-400 font-semibold mt-1">Perfect for small teams</p>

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
                      <span>Functional Support: Basic Q&A + L1</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Monthly Governance Review</span>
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
                <p className="text-xs text-gray-400 font-semibold mt-1">For scale enterprise</p>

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

          <div className="bg-gray-50 rounded-2xl border border-gray-150 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto mt-12">
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-[#1A1A1A]">Need a tailored enterprise SLA?</h4>
              <p className="text-xs text-gray-400 font-medium">Get a custom helpdesk structure designed for your user size. *Conditions apply.</p>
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

      <section className="py-16 bg-[#F8F9FA] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="font-display font-black text-xl sm:text-2xl text-[#1A1A1A]">
              Helpdesk Scope Comparison Matrix
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              A transparent breakdown of functional levels offered under each helpdesk tier
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-150 font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Feature / Capability</th>
                    <th className="py-4 px-6 text-center">Essential</th>
                    <th className="py-4 px-6 text-center">Advanced</th>
                    <th className="py-4 px-6 text-center">Premium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-600">
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Incident Management (L1 Support)</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Functional Support (L2 DAX & Query help)</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Proactive Performance Monitoring</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Custom Enhancement Requests</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Monthly Governance Review Session</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-600 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Dedicated Architect Advisory</td>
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

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Our Support Lifecycle Process
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              Transparent workflows that ensure every operational issue is logged, assignments resolved, and SLAs achieved.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">01</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Log & Categorize</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Ticket submission through helpdesk email/portal. Initial severity checks and priority categorization.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">02</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Triage & Assign</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Map ticket to specialized analyst or database engineer. Assign SLA targets based on tier.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">03</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Analyze & Resolve</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Debug data models, optimize complex formulas (DAX), and apply swift functional enhancements.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">04</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Validate & Close</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Thoroughly test dashboards, secure customer/user approvals, and log corrective resolution actions.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3 relative">
              <span className="font-mono text-brand-orange font-black text-xs block">05</span>
              <h5 className="font-bold text-xs text-[#1A1A1A]">Report & Improve</h5>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Conduct monthly governance reviews, highlight user adoption metrics, and suggest roadmap enhancements.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
