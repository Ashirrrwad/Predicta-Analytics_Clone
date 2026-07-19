import { useState } from "react";
import { ShoppingBag, ArrowRight, CheckCircle2, TrendingUp, Sparkles, Filter, Users, ShieldCheck, Layers, HelpCircle } from "lucide-react";
// @ts-ignore
import ecommerceIllustration from "../assets/images/ecommerce_analytics_illustration_1784360047450.jpg";

interface Props {
  onOpenDemo: () => void;
}

export default function EcommerceAnalyticsView({ onOpenDemo }: Props) {
  const [selectedCohortMetric, setSelectedCohortMetric] = useState<"retention" | "ltv">("retention");

  const cohortData = {
    retention: [
      { cohort: "Q1 Acquisition", m1: "100%", m2: "45%", m3: "38%", m4: "35%", m5: "32%", m6: "31%" },
      { cohort: "Q2 Acquisition", m1: "100%", m2: "48%", m3: "41%", m4: "36%", m5: "34%", m6: "32%" },
      { cohort: "Q3 Acquisition", m1: "100%", m2: "51%", m3: "44%", m4: "39%", m5: "37%", m6: "35%" },
    ],
    ltv: [
      { cohort: "Q1 Acquisition", m1: "$82", m2: "$114", m3: "$138", m4: "$162", m5: "$180", m6: "$195" },
      { cohort: "Q2 Acquisition", m1: "$85", m2: "$121", m3: "$149", m4: "$174", m5: "$192", m6: "$210" },
      { cohort: "Q3 Acquisition", m1: "$88", m2: "$129", m3: "$158", m4: "$189", m5: "$212", m6: "$234" },
    ],
  };

  const activeRows = cohortData[selectedCohortMetric];

  const getBgOpacityClass = (val: string) => {
    if (val.includes("100%")) return "bg-orange-500 text-white font-bold";
    if (val.startsWith("$")) {
      const num = parseInt(val.replace("$", ""), 10);
      if (num > 200) return "bg-orange-600 text-white";
      if (num > 150) return "bg-orange-500 text-white";
      if (num > 100) return "bg-orange-400 text-white font-semibold";
      return "bg-orange-100 text-orange-950";
    }
    const percent = parseInt(val.replace("%", ""), 10);
    if (percent > 45) return "bg-orange-400 text-white font-semibold";
    if (percent > 35) return "bg-orange-200 text-orange-950 font-semibold";
    return "bg-orange-50 text-orange-900";
  };

  const keyFeatures = [
    {
      title: "Sales & Revenue Dashboard",
      desc: "Visualise all your digital channels in one place: Google Ads, Facebook, LinkedIn, SEO metrics, email campaigns, and more. Get a comprehensive overview of your marketing KPIs in real-time.",
    },
    {
      title: "Product Performance Analysis",
      desc: "Discover which products are driving sales and which ones need attention. Analyze best-sellers, inventory turnover, profit margins, and product-specific trends.",
    },
    {
      title: "Seamless Integration with E-commerce Platforms",
      desc: "Easily connect with Shopify, WooCommerce, Magento, BigCommerce, and other platforms. Say goodbye to manual data uploads and enjoy real-time syncing and accuracy.",
    },
    {
      title: "Customers Journey Tracking",
      desc: "Understand every step your customers take from landing page visits to checkout. Identify drop-offs, optimize user experience, and increase cart-to-checkout conversion rates.",
    },
    {
      title: "Marketing & Channel Attribution",
      desc: "Know exactly which marketing channels are bringing in high-value customers. Attribute sales and conversions to the right campaigns (Google Ads, Social Media, SEO, Email, etc.) for better ROI.",
    },
    {
      title: "Customer Segmentation & Behavior Insights",
      desc: "Segment customers based on behavior, purchase history, and demographics. Personalize marketing efforts to improve retention, loyalty, and lifetime value (CLTV).",
    },
  ];

  const whyChooseUs = [
    {
      title: "E-commerce Expertise",
      desc: "Proven strategies tailored for online retail businesses. We understand conversion funnels, catalog sizing, and seasonal shifts.",
    },
    {
      title: "Scalable & Flexible",
      desc: "Suitable for small online stores to large-scale multi-brand e-commerce operations with complex checkout systems.",
    },
    {
      title: "Data that Drives Growth",
      desc: "We focus heavily on the critical metrics that directly impact your gross checkout sales, margins, and bottom-line profitability.",
    },
    {
      title: "Visual & Actionable Insights",
      desc: "Extremely user-friendly dashboard interfaces designed specifically for fast-paced business owners and remote marketing teams.",
    },
    {
      title: "End-to-End Support",
      desc: "From API integration and historical cleanups to weekly strategy optimization, we are your dedicated analytics growth partner.",
    },
  ];

  return (
    <div className="animate-in fade-in duration-300">
      {/*Hero  */}
      <section className="relative overflow-hidden bg-white pt-24 pb-20 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Hero Left Side */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-1.5 bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/15 animate-pulse duration-[3000ms]">
                <ShoppingBag className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-orange">
                  E-COMMERCE METRICS
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-tight">
                Turn Data into Revenue. <br />
                <span className="text-brand-orange">Make Every Visitor Count</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
                In the world of e-commerce, data is power. Predicta Analytics equips your online business with advanced E-Commerce Analytics & Reporting tools that help you track, analyze, and optimize your entire sales funnel from website traffic to final purchase.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenDemo}
                  className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Request Custom Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-4 border-l border-gray-200 pl-4 py-1">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono font-extrabold text-gray-800 uppercase tracking-widest">
                      E-COMM SYNC
                    </span>
                    <span className="block text-[9px] font-medium text-gray-400">
                      Shopify & Stripe Native
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src={ecommerceIllustration} 
                  alt="Ecommerce Analytics Illustration" 
                  className="w-full h-auto rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-2xl blur-xl" />
                <div className="relative bg-white rounded-2xl p-5 border border-gray-150 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                      <span className="text-xs font-mono font-bold text-gray-400">MERCHANDISE // LTV_COHORT_GRID</span>
                    </div>
                    <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px]">
                      <button
                        onClick={() => setSelectedCohortMetric("retention")}
                        className={`px-3 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          selectedCohortMetric === "retention" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Retention
                      </button>
                      <button
                        onClick={() => setSelectedCohortMetric("ltv")}
                        className={`px-3 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          selectedCohortMetric === "ltv" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        LTV Cash Flow
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <div className="min-w-[380px] space-y-2">
                      <div className="grid grid-cols-7 text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider text-center">
                        <span className="text-left font-semibold">Segment</span>
                        <span>Month 1</span>
                        <span>Month 2</span>
                        <span>Month 3</span>
                        <span>Month 4</span>
                        <span>Month 5</span>
                        <span>Month 6</span>
                      </div>

                      {activeRows.map((row, i) => (
                        <div key={i} className="grid grid-cols-7 items-center text-xs text-center gap-1.5">
                          <span className="text-left font-semibold text-gray-700 truncate text-[11px]">{row.cohort}</span>
                          <span className={`py-2 rounded-lg font-mono text-[11px] ${getBgOpacityClass(row.m1)}`}>{row.m1}</span>
                          <span className={`py-2 rounded-lg font-mono text-[11px] ${getBgOpacityClass(row.m2)}`}>{row.m2}</span>
                          <span className={`py-2 rounded-lg font-mono text-[11px] ${getBgOpacityClass(row.m3)}`}>{row.m3}</span>
                          <span className={`py-2 rounded-lg font-mono text-[11px] ${getBgOpacityClass(row.m4)}`}>{row.m4}</span>
                          <span className={`py-2 rounded-lg font-mono text-[11px] ${getBgOpacityClass(row.m5)}`}>{row.m5}</span>
                          <span className={`py-2 rounded-lg font-mono text-[11px] ${getBgOpacityClass(row.m6)}`}>{row.m6}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center text-xs">
                    <div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase font-mono">Core Insights</p>
                      <p className="text-gray-800 font-semibold mt-0.5">Average checkout drag: <span className="text-red-500 font-mono">-2.1s</span></p>
                    </div>
                    <div className="bg-orange-50 text-brand-orange px-2.5 py-1 rounded-md font-bold font-mono">
                      AOV Trend: +5.8%
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/*Key Features */}
      <section className="py-20 bg-brand-gray/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1A1A]">
              Ecommerce Analytics Tool Features
            </h2>
            <div className="w-12 h-1 bg-brand-orange mx-auto rounded-full" />
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              With real-time dashboards, automated reports, and deep customer insights, we empower you to maximise conversions, reduce cart abandonment and boost profitability.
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
                  <span>RS-Service Connected</span>
                  <span>•</span>
                  <span className="text-emerald-500">Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-2.5 py-1 rounded-md">
                PROVEN RESULTS
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight leading-tight">
                Why Choose Predicta <br />for E-Commerce?
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
                At Predicta Analytics, we blend deep expertise in data science with hands-on retail marketing experience to deliver the most powerful e-commerce intelligence tools on the market.
              </p>
              <div className="p-5 bg-orange-50/50 rounded-2xl border border-brand-orange/10 space-y-2">
                <h4 className="font-sans font-bold text-xs text-[#1A1A1A]">Drive Performance with Predicta Analytics</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Stop relying on guesswork. With Predicta Analytics, you gain clarity, control, and confidence in your digital marketing strategies.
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

      {/* 4. Bottom CTA Section */}
      <section className="bg-[#1A1A1A] py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <Sparkles className="w-8 h-8 text-brand-orange mx-auto animate-pulse" />
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl max-w-2xl mx-auto tracking-tight">
            Discover how our E-Commerce Analytics & Reporting Solutions can transform your business
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
            Get automated tracking across Shopify, multi-network marketing attribution, and clear margin breakdowns immediately.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Book a Consultation with e-commerce expert</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
