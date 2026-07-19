import React, { useState } from "react";
import { Check, ArrowRight, Shield, RefreshCw, Smartphone, Sparkles, Send, CheckCircle2, Phone, Mail } from "lucide-react";

interface WebMaintenanceViewProps {
  onOpenDemo: () => void;
}

export default function WebMaintenanceView({ onOpenDemo }: WebMaintenanceViewProps) {
  const [selectedScenario, setSelectedScenario] = useState<string>("protect");
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "Website Maintenance Plan Inquiry",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.email) {
      setIsSubmitted(true);
      localStorage.setItem("predicta_maintenance_lead", JSON.stringify(formData));
    }
  };

  const scenarios = [
    {
      id: "protect",
      label: "Just security & backups — hands off",
      planName: "Protect Essential",
      price: "$299/mo",
      desc: "Keeps your CMS and core site safe, monitored, and running cleanly behind firewalls without active changes."
    },
    {
      id: "standard",
      label: "Regular updates + basic SEO health",
      planName: "Perform Standard",
      price: "$699/mo",
      desc: "Perfect for growing businesses that require routine updates, content edits, and ongoing Core Web Vitals checks."
    },
    {
      id: "advanced",
      label: "Active growth with AI tools + strategy",
      planName: "Evolve Advanced",
      price: "$1,499/mo",
      desc: "For rapid scale. Fully managed, with dynamic conversion landing pages, real-time security, and AI-driven SEO integrations."
    },
    {
      id: "premium",
      label: "Mission-critical uptime + full service",
      planName: "Command Premium",
      price: "$2,999/mo",
      desc: "Enterprise SLA. Under 2 hours response times, unlimited custom landing pages, weekly backups, and continuous security."
    }
  ];

  const addons = [
    { name: "Annual website health audit with complete website performance", price: "$500", type: "One-time" },
    { name: "Additional staging environment setup with testing configuration", price: "$300", type: "One-off" },
    { name: "One-time website security audit with hardening service", price: "$300", type: "One-time" },
    { name: "Additional landing page creation with responsive website design", price: "$300", type: "One-off" },
    { name: "Extra website content updates beyond included monthly support plan", price: "$50", type: "Per Hour" },
    { name: "One-time website speed audit with complete optimization", price: "$500", type: "One-time" }
  ];

  const faqItems = [
    {
      q: "Can I upgrade or downgrade my maintenance plan?",
      a: "Yes. You can upgrade, downgrade, or pause your selected plan anytime. Changes will take effect starting the next billing cycle."
    },
    {
      q: "Is there any lock-in contract?",
      a: "No long-term commitments. All monthly maintenance contracts have a simple 3-month minimum to secure baseline setup and auditing, and are month-to-month thereafter."
    },
    {
      q: "What count as content updates?",
      a: "Content updates include text adjustments, uploading blog articles, updating product info, changing team photos, adding standard buttons, or minor styling adjustments."
    },
    {
      q: "How does the sub-2-second load time guarantee work?",
      a: "During our onboarding and optimization phases, we audit your code and configure premium caching layer, optimized image rendering, and server adjustments to ensure optimal loading speeds."
    }
  ];

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="animate-in fade-in duration-300">
      
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-20 border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <span className="text-brand-orange font-bold tracking-[0.2em] text-[10px] uppercase bg-brand-orange/10 px-3 py-1 rounded-full inline-block border border-brand-orange/15 animate-pulse duration-[3000ms] mb-4">
            Predicta Support
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-none mb-6">
            Website <span className="text-brand-orange">Maintenance</span>
          </h1>
          
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto mt-4">
            <span className="bg-gray-100 text-gray-500 font-mono font-bold text-[10px] px-3 py-1 rounded-full border border-gray-150">
              ⚡ 140+ Happy Clients
            </span>
            <span className="bg-gray-100 text-gray-500 font-mono font-bold text-[10px] px-3 py-1 rounded-full border border-gray-150">
              ⚡ 35+ Running Projects
            </span>
            <span className="bg-gray-100 text-gray-500 font-mono font-bold text-[10px] px-3 py-1 rounded-full border border-gray-150">
              ⚡ 781+ Projects Completed
            </span>
            <span className="bg-gray-100 text-gray-500 font-mono font-bold text-[10px] px-3 py-1 rounded-full border border-gray-150">
              ⚡ WordPress & SEO Specialists
            </span>
          </div>

          <div className="pt-8 flex justify-center">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Explore Maintenance Plans</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 max-w-5xl mx-auto text-left">
            {[
              "Monthly updates, backups & security",
              "Upgrade or downgrade anytime",
              "On-page SEO optimisation included",
              "No lock-in beyond 3 months"
            ].map((v, i) => (
              <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-150 flex items-center space-x-3">
                <Check className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="text-xs font-bold text-gray-600 leading-normal">{v}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-16 bg-[#F8F9FA] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <h2 className="font-display font-black text-xl sm:text-2xl text-[#1A1A1A]">
              What does your website need?
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              Select the scenario that best describes your situation to match with the perfect plan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {scenarios.map((scen) => {
              const isSelected = selectedScenario === scen.id;
              return (
                <button
                  key={scen.id}
                  onClick={() => setSelectedScenario(scen.id)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer focus:outline-none flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#1A1A1A] text-white border-transparent shadow-xl"
                      : "bg-white text-gray-800 border-gray-200 hover:border-brand-orange/35"
                  }`}
                >
                  <div className="space-y-3">
                    <p className={`text-[10px] font-mono font-bold tracking-widest uppercase ${isSelected ? "text-brand-orange" : "text-gray-400"}`}>
                      Scenario
                    </p>
                    <h4 className="font-display font-bold text-xs sm:text-sm leading-snug">
                      {scen.label}
                    </h4>
                    <p className={`text-[11px] leading-relaxed font-semibold ${isSelected ? "text-gray-300" : "text-gray-400"}`}>
                      {scen.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100/10 flex items-center justify-between w-full">
                    <span className={`text-[10px] font-bold font-mono ${isSelected ? "text-white" : "text-[#1A1A1A]"}`}>
                      {scen.planName}
                    </span>
                    <span className="text-brand-orange font-mono font-black text-xs">
                      {scen.price}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Pricing Table matrix */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              What's included in each plan
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              From sign-up to fully managed care in under two weeks.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-150 font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6 w-1/3">Features</th>
                    <th className={`py-4 px-4 text-center ${selectedScenario === "protect" ? "bg-brand-orange/5 text-brand-orange" : "text-[#1A1A1A]"}`}>
                      Protect <br /> <span className="text-xs font-mono font-black">$299/mo</span>
                    </th>
                    <th className={`py-4 px-4 text-center ${selectedScenario === "standard" ? "bg-brand-orange/5 text-brand-orange" : "text-[#1A1A1A]"}`}>
                      Perform <br /> <span className="text-xs font-mono font-black">$699/mo</span>
                    </th>
                    <th className={`py-4 px-4 text-center ${selectedScenario === "advanced" ? "bg-brand-orange/5 text-brand-orange" : "text-[#1A1A1A]"}`}>
                      Evolve <br /> <span className="text-xs font-mono font-black">$1,499/mo</span>
                    </th>
                    <th className={`py-4 px-4 text-center ${selectedScenario === "premium" ? "bg-brand-orange/5 text-brand-orange" : "text-[#1A1A1A]"}`}>
                      Command <br /> <span className="text-xs font-mono font-black">$2,999/mo</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-600">
                  
                  <tr className="bg-gray-50/50">
                    <td colSpan={5} className="py-2.5 px-6 font-mono text-[9px] font-bold tracking-widest uppercase text-gray-400">
                      SECURITY & RELIABILITY
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Security Monitoring & Malware Scanning</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Advanced Security Firewall</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">AI - Powered Security</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Uptime Monitoring (24/7)</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                  </tr>

                  <tr className="bg-gray-50/50">
                    <td colSpan={5} className="py-2.5 px-6 font-mono text-[9px] font-bold tracking-widest uppercase text-gray-400">
                      BACKUPS
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Automated Backups</td>
                    <td className="text-center py-3 font-mono font-bold text-gray-500 text-[11px]">Weekly</td>
                    <td className="text-center py-3 font-mono font-bold text-gray-500 text-[11px]">Daily</td>
                    <td className="text-center py-3 font-mono font-bold text-emerald-600 text-[11px]">Real-Time</td>
                    <td className="text-center py-3 font-mono font-bold text-emerald-600 text-[11px]">Continuous</td>
                  </tr>

                  <tr className="bg-gray-50/50">
                    <td colSpan={5} className="py-2.5 px-6 font-mono text-[9px] font-bold tracking-widest uppercase text-gray-400">
                      CONTENT & DESIGN
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Content Update Hours</td>
                    <td className="text-center py-3 font-mono text-[11px]">1 Hour*</td>
                    <td className="text-center py-3 font-mono text-[11px]">3 Hours*</td>
                    <td className="text-center py-3 font-mono text-[11px]">5 Hours*</td>
                    <td className="text-center py-3 font-mono text-[11px] text-emerald-600 font-extrabold">Unlimited*</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">New Landing Page/Quarter</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 font-mono text-[11px]">1 Page*</td>
                    <td className="text-center py-3 font-mono text-[11px]">2 Pages*</td>
                    <td className="text-center py-3 font-mono text-[11px] text-emerald-600 font-extrabold">Unlimited*</td>
                  </tr>

                  <tr className="bg-gray-50/50">
                    <td colSpan={5} className="py-2.5 px-6 font-mono text-[9px] font-bold tracking-widest uppercase text-gray-400">
                      MAINTENANCE & UPDATES
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">CMS/Plugin Updates</td>
                    <td className="text-center py-3 font-mono text-[11px]">Monthly</td>
                    <td className="text-center py-3 font-mono text-[11px]">Fortnightly</td>
                    <td className="text-center py-3 font-mono text-[11px]">Weekly</td>
                    <td className="text-center py-3 font-mono text-[11px]">Weekly</td>
                  </tr>

                  <tr className="bg-gray-50/50">
                    <td colSpan={5} className="py-2.5 px-6 font-mono text-[9px] font-bold tracking-widest uppercase text-gray-400">
                      SUPPORT & OUTCOMES
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Support Channels</td>
                    <td className="text-center py-3 text-[11px]">Email</td>
                    <td className="text-center py-3 text-[11px]">Email</td>
                    <td className="text-center py-3 text-[11px]">Email + Phone</td>
                    <td className="text-center py-3 text-[11px]">Email + Phone</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">SLA Response Time</td>
                    <td className="text-center py-3 font-mono text-[11px]">48 Hours*</td>
                    <td className="text-center py-3 font-mono text-[11px]">24 Hours*</td>
                    <td className="text-center py-3 font-mono text-[11px]">8 Hours*</td>
                    <td className="text-center py-3 font-mono text-[11px] text-brand-orange font-bold">2 Hours*</td>
                  </tr>

                  <tr className="bg-gray-50/50">
                    <td colSpan={5} className="py-2.5 px-6 font-mono text-[9px] font-bold tracking-widest uppercase text-gray-400">
                      SEO & PERFORMANCE
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">SEO Tracking & Reporting*</td>
                    <td className="text-center py-3 text-[11px] font-mono font-bold text-gray-400">Basic</td>
                    <td className="text-center py-3 text-[11px] font-mono font-bold text-gray-400">Basic</td>
                    <td className="text-center py-3 text-[11px] font-mono font-bold text-brand-orange">Advanced</td>
                    <td className="text-center py-3 text-[11px] font-mono font-bold text-emerald-600">Advanced + AI SEO</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">A/B Test Management</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-gray-300 font-bold">–</td>
                    <td className="text-center py-3 text-[11px]">1 Per Month*</td>
                    <td className="text-center py-3 text-[11px] font-extrabold text-emerald-600">Unlimited*</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-6 font-bold text-[#1A1A1A]">Speed & Performance Optimisation*</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                    <td className="text-center py-3 text-emerald-500 font-bold">✔</td>
                  </tr>

                </tbody>
              </table>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-150 text-[10px] text-gray-400 font-bold font-mono uppercase text-center">
              * CONDITIONS APPLY. SEO & PERFORMANCE OPTIMISATIONS ARE SECURELY BUNDLED WITH SPECIFIED SERVICE PACKAGES.
            </div>
          </div>

        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              How it works
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              From sign-up to fully managed care in under two weeks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-brand-orange/20 font-mono text-3xl font-black">01</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Site audit</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                We review your website health, security setup, performance metrics, and technical structure to identify improvement opportunities and critical issues.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-brand-orange/20 font-mono text-3xl font-black">02</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Onboarding setup</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Backups, monitoring, staging access, and website security are configured for complete maintenance and support services.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-brand-orange/20 font-mono text-3xl font-black">03</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Baseline report</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                A detailed report is prepared covering website security, loading speed, SEO status, and recommended optimization actions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-brand-orange/20 font-mono text-3xl font-black">04</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Ongoing care</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Regular updates, monitoring, reporting, optimization, and proactive support are provided based on your selected maintenance plan.
              </p>
            </div>

          </div>

        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Need something extra?
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              Available to all plan holders on request. Tailor your maintenance with targeted on-demand additions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {addons.map((add, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-150 flex flex-col justify-between">
                <p className="text-xs text-gray-800 font-bold leading-normal">
                  {add.name}
                </p>
                <div className="mt-6 pt-4 border-t border-gray-200/60 flex items-baseline justify-between">
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">{add.type}</span>
                  <span className="text-brand-orange font-mono font-black text-sm">{add.price}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-b border-gray-150">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="font-display font-black text-2xl text-[#1A1A1A]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-gray-400 font-medium">
              You have questions? We have answers.
            </p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {faqItems.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-150 overflow-hidden">
                <button
                  onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                  className="w-full text-left p-5 font-bold text-xs sm:text-sm text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center justify-between cursor-pointer focus:outline-none"
                >
                  <span>{item.q}</span>
                  <span className="text-lg text-brand-orange shrink-0 ml-4">
                    {openFaqIdx === idx ? "−" : "+"}
                  </span>
                </button>
                {openFaqIdx === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-gray-500 leading-relaxed border-t border-gray-100 font-medium">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gray-50 rounded-3xl border border-gray-150 p-8 sm:p-12 shadow-sm space-y-8">
            <div className="text-center space-y-2">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
                Need Help Managing Your Website?
              </h2>
              <p className="text-xs text-gray-400 font-semibold max-w-lg mx-auto">
                Submit your details and get the right website maintenance solution for your business.
              </p>
            </div>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="First Name"
                      className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Last Name"
                      className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Email Address"
                      className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Mobile Number"
                      className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Subject of interest"
                    className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your Message"
                    className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1A1A1A] text-white hover:bg-black font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Submit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="bg-brand-orange/10 border border-brand-orange/20 rounded-2xl p-8 text-center space-y-3 animate-in zoom-in duration-300">
                <CheckCircle2 className="w-12 h-12 text-brand-orange mx-auto" />
                <h3 className="font-display font-black text-lg text-white bg-brand-orange inline-block px-4 py-1.5 rounded-full">
                  Request Saved!
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed font-semibold max-w-md mx-auto">
                  Thank you, <span className="font-bold">{formData.firstName}</span>. We've recorded your inquiry regarding website maintenance. Our technicians will touch base with you shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs text-brand-orange font-bold underline hover:text-brand-orange/80 focus:outline-none pt-4 block mx-auto"
                >
                  Submit another ticket
                </button>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
