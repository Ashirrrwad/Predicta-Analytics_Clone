import { useState } from "react";
import { DollarSign, ArrowRight, CheckCircle2, TrendingUp, Sparkles, PieChart, Landmark, ShieldAlert, BadgePercent, ArrowUpRight } from "lucide-react";
// @ts-ignore
import financialIllustration from "../assets/images/financial_analytics_illustration_1784359521407.jpg";

interface Props {
  onOpenDemo: () => void;
}

export default function FinancialAnalyticsView({ onOpenDemo }: Props) {
  const [activeTab, setActiveTab] = useState<"margin" | "forecasting">("margin");

  const keyFeatures = [
    {
      title: "Unified Marketing Dashboard",
      desc: "Visualize all your digital channels in one place – Google Ads, Facebook, LinkedIn, SEO metrics, email campaigns, and more. Get a comprehensive overview of your marketing KPIs in real-time.",
    },
    {
      title: "Profitability & Margin Insights",
      desc: "Analyze profitability by product, service, region, or business unit. Understand gross and net margins, and uncover hidden revenue leaks impacting your bottom line.",
    },
    {
      title: "Automated Financial Reporting",
      desc: "Say goodbye to manual spreadsheets. Generate professional financial reports automatically, with options for scheduled delivery to stakeholders, CFOs, and management teams.",
    },
    {
      title: "Expense & Cost Analysis",
      desc: "Drill down into your expense data to identify cost-saving opportunities, reduce wastage, and improve operational efficiency. Categorize spending across departments, projects, or periods.",
    },
    {
      title: "Financial Forecasting & Budgeting",
      desc: "Leverage predictive models to forecast revenue, expenses, and cash flow. Set realistic budgets and track performance against financial targets for better financial planning.",
    },
    {
      title: "KPI & Ratio Tracking",
      desc: "Monitor critical financial KPIs such as EBITDA, operating margins, debt-to-equity ratio, liquidity ratios, and more. Make strategic decisions based on accurate, up-to-date data.",
    },
  ];

  const whyChooseUs = [
    {
      title: "Designed for Business Leaders & CFOs",
      desc: "Simplified yet powerful financial analytics for strategic decision-making, designed to eliminate information overload.",
    },
    {
      title: "Customizable & Scalable",
      desc: "Tailored financial dashboards and reports to suit your specific company structure, entities, and subsidiaries.",
    },
    {
      title: "Data Accuracy & Transparency",
      desc: "Ensure 100% reliable financial data for audits, board reporting, tax preparation, and ongoing strategic planning.",
    },
    {
      title: "Predictive & Actionable Insights",
      desc: "Move instantly from passive reactive reporting to proactive financial management and dynamic budget simulations.",
    },
    {
      title: "Expert Support & Onboarding",
      desc: "Get dedicated assistance from qualified financial analysts to implement, customize, and optimize your financial stack.",
    },
  ];

  return (
    <div className="animate-in fade-in duration-300">
      {/* 1. Hero Block */}
      <section className="relative overflow-hidden bg-white pt-24 pb-20 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Hero Left Side */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-1.5 bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/15 animate-pulse duration-[3000ms]">
                <Landmark className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-orange">
                  LEDGER DATA SYNC
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-tight">
                Financial <br />
                <span className="text-brand-orange">Analytics Engine</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
                From cash flow analysis to profit margins and expense tracking, our platform gives you the clarity and confidence to make informed financial decisions and drive sustainable growth.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenDemo}
                  className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Talk to a Financial Analytics Expert</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-4 border-l border-gray-200 pl-4 py-1">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono font-extrabold text-gray-800 uppercase tracking-widest">
                      SECURE LEDGER
                    </span>
                    <span className="block text-[9px] font-medium text-gray-400">
                      AES-256 Encryption
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src={financialIllustration} 
                  alt="Financial Analytics Tool Illustration" 
                  className="w-full h-auto rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-2xl blur-xl" />
                <div className="relative bg-white rounded-2xl p-5 border border-gray-150 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-orange" />
                      <span className="text-xs font-mono font-bold text-gray-400">LEDGER // PNL_STRIATED_SHEET</span>
                    </div>
                    <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px]">
                      <button
                        onClick={() => setActiveTab("margin")}
                        className={`px-3 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeTab === "margin" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Net Income Margins
                      </button>
                      <button
                        onClick={() => setActiveTab("forecasting")}
                        className={`px-3 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeTab === "forecasting" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Run Rate Forecasts
                      </button>
                    </div>
                  </div>

                  {activeTab === "margin" ? (
                    <div className="space-y-3">
                      <div className="bg-orange-50/50 p-4 rounded-xl border border-brand-orange/5 flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-gray-400 font-bold font-mono">GROSS PROFIT MARGIN</p>
                          <p className="text-2xl font-black text-gray-900 mt-1">68.4%</p>
                        </div>
                        <div className="text-right">
                          <span className="text-emerald-500 text-xs font-bold font-mono flex items-center justify-end">
                            <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                            +2.4%
                          </span>
                          <span className="text-[10px] text-gray-400">vs Last Quarter</span>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center py-1.5 border-b border-gray-50 text-gray-600">
                          <span className="font-semibold">SaaS Cost of Goods (COGS)</span>
                          <span className="font-mono">$41,200</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5 border-b border-gray-50 text-gray-600">
                          <span className="font-semibold">Sales & Marketing Expense</span>
                          <span className="font-mono">$114,800</span>
                        </div>
                        <div className="flex justify-between items-center py-1.5 text-gray-800 font-bold">
                          <span>Adjusted EBITDA</span>
                          <span className="font-mono text-brand-orange">$248,500</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-gray-50 p-3 rounded-lg text-center">
                          <p className="text-[9px] text-gray-400 font-bold font-mono uppercase">12-Month ARR</p>
                          <p className="text-sm font-bold text-gray-800 mt-1">$4.2M</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg text-center">
                          <p className="text-[9px] text-gray-400 font-bold font-mono uppercase">LTV to CAC</p>
                          <p className="text-sm font-bold text-gray-800 mt-1">4.2x</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg text-center">
                          <p className="text-[9px] text-gray-400 font-bold font-mono uppercase">Payback Period</p>
                          <p className="text-sm font-bold text-gray-800 mt-1">6.8 Mo</p>
                        </div>
                      </div>
                      <div className="p-3 bg-orange-50 border border-brand-orange/10 rounded-xl text-[11px] text-orange-950 font-medium">
                        📊 <strong>Cash Flow Simulation:</strong> Based on a 5% monthly churn projection, dynamic cash runway remains stable at <strong>24 months</strong> under current spending thresholds.
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-mono font-bold">
                    <span>SOC2 SECURE LEDGER CONNECT</span>
                    <span className="text-emerald-500 flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" />
                      LIVE FEED
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/*Key Features*/}
      <section className="py-20 bg-brand-gray/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1A1A]">
              Financial Analytics Platform Features
            </h2>
            <div className="w-12 h-1 bg-brand-orange mx-auto rounded-full" />
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              Take complete, automated control of your general ledger operations. Say goodbye to fragmented manual spreadsheets and step into automated margin visualizers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((feat, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-orange/20 hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-6">
                    <span className="text-brand-orange text-xs font-mono font-bold">0{idx + 1}</span>
                  </div>
                  <h3 className="font-sans font-extrabold text-base text-[#1A1A1A] mb-3 group-hover:text-brand-orange transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-50 flex items-center space-x-1 text-[11px] font-mono font-bold text-brand-orange uppercase tracking-wider">
                  <span>Ledger Connected</span>
                  <span>•</span>
                  <span className="text-emerald-500">Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*Why Choose Us  */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-2.5 py-1 rounded-md">
                FINANCIAL RIGOR
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight leading-tight">
                Why Choose Predicta <br />for Financials?
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
                Our custom pipelines pull financial and ledger data directly from Stripe, QuickBooks, NetSuite, and more, applying rigorous accounting logic and double-entry auditing standards.
              </p>
              <div className="p-5 bg-orange-50/50 rounded-2xl border border-brand-orange/10 space-y-2">
                <h4 className="font-sans font-bold text-xs text-[#1A1A1A]">Unified Ledger & Checkout Analytics</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Verify unit economics down to individual SKUs, order attribution paths, and general ledger accounts automatically.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUs.map((item, idx) => (
                <div key={idx} className="p-6 bg-brand-gray/20 rounded-2xl border border-transparent hover:border-gray-100 hover:bg-white hover:shadow-md transition-all duration-300">
                  <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs mb-4 font-mono">
                    ✓
                  </div>
                  <h4 className="font-sans font-bold text-sm text-[#1A1A1A] mb-2">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/*Bottom CTA Section */}
      <section className="bg-[#1A1A1A] py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <Sparkles className="w-8 h-8 text-brand-orange mx-auto animate-pulse" />
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl max-w-2xl mx-auto tracking-tight">
            Discover how our Financial Analytics & Reporting Solutions can transform your business
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
            Integrate all Stripe billing data, ledger systems, and unit economics tools into a unified real-time margin cockpit.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Talk to a Financial Analytics Expert</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
