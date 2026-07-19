import { useState } from "react";
import { PRODUCTS } from "../data";
import { ArrowRight, CheckCircle2, TrendingUp, Sparkles, Filter, RefreshCw, BarChart2, ShieldCheck } from "lucide-react";

export default function ProductSections({ onOpenDemo }: { onOpenDemo: () => void }) {
  const [selectedMktAttribution, setSelectedMktAttribution] = useState<"first" | "linear" | "last">("linear");
  const [selectedCohortMetric, setSelectedCohortMetric] = useState<"retention" | "ltv">("retention");
  const [hoveredLedgerRow, setHoveredLedgerRow] = useState<number | null>(null);
  const [seoKeywordFilter, setSeoKeywordFilter] = useState<"all" | "high-intent" | "branding">("all");

  const renderMarketingMockup = () => {
    const attributionWeights = {
      first: { google: "100%", meta: "0%", tiktok: "0%", linkedin: "0%" },
      linear: { google: "25%", meta: "25%", tiktok: "25%", linkedin: "25%" },
      last: { google: "10%", meta: "15%", tiktok: "10%", linkedin: "65%" },
    };

    const activeWeights = attributionWeights[selectedMktAttribution];

    return (
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-xs font-mono font-bold text-gray-400">PIPELINE_RESOLVER // ATTRIBUTION</span>
          </div>
          <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px]">
            {(["first", "linear", "last"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setSelectedMktAttribution(mode)}
                className={`px-2.5 py-1 font-bold rounded-md capitalize cursor-pointer transition-all ${
                  selectedMktAttribution === mode ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-12 text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider px-2">
            <span className="col-span-4">Channel</span>
            <span className="col-span-3 text-right">Spend</span>
            <span className="col-span-3 text-right">Attributed Rev</span>
            <span className="col-span-2 text-right">Weight</span>
          </div>

          {[
            { name: "Google Paid Search", spend: "$8,400", rev: "$43,680", color: "text-blue-600", bg: "bg-blue-500", weight: activeWeights.google },
            { name: "Meta Retargeting", spend: "$6,200", rev: "$27,900", color: "text-purple-600", bg: "bg-purple-500", weight: activeWeights.meta },
            { name: "TikTok Influencer", spend: "$3,100", rev: "$12,090", color: "text-slate-900", bg: "bg-black", weight: activeWeights.tiktok },
            { name: "LinkedIn InMail", spend: "$2,300", rev: "$13,340", color: "text-indigo-700", bg: "bg-indigo-600", weight: activeWeights.linkedin },
          ].map((channel, i) => (
            <div key={i} className="grid grid-cols-12 items-center text-xs p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors">
              <div className="col-span-4 flex items-center space-x-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${channel.bg}`} />
                <span className="font-semibold text-gray-800 truncate">{channel.name}</span>
              </div>
              <span className="col-span-3 text-right font-mono font-medium text-gray-600">{channel.spend}</span>
              <span className="col-span-3 text-right font-mono font-bold text-gray-900">{channel.rev}</span>
              <div className="col-span-2 text-right">
                <span className="font-mono text-[10px] font-bold bg-brand-orange/10 text-brand-orange px-1.5 py-0.5 rounded-md">
                  {channel.weight}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <div className="flex items-center justify-between text-[11px] font-medium text-gray-500 mb-1 px-1">
            <span>Frictionless Attribution Flow</span>
            <span className="text-brand-orange font-bold font-mono">Normalized ROAS: 4.82x</span>
          </div>
          <div className="h-6 bg-gray-100 rounded-lg overflow-hidden flex">
            <div className="bg-blue-500 transition-all duration-300" style={{ width: activeWeights.google }} />
            <div className="bg-purple-500 transition-all duration-300" style={{ width: activeWeights.meta }} />
            <div className="bg-black transition-all duration-300" style={{ width: activeWeights.tiktok }} />
            <div className="bg-indigo-600 transition-all duration-300" style={{ width: activeWeights.linkedin }} />
          </div>
          <p className="text-[10px] text-gray-400 mt-2 text-center italic font-medium">
            *Attribution changes update client conversion schemas dynamically.
          </p>
        </div>
      </div>
    );
  };

  const renderEcommerceMockup = () => {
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
      if (val.includes("100%")) return "bg-emerald-500 text-white";
      if (val.startsWith("$")) {
        const num = parseInt(val.replace("$", ""), 10);
        if (num > 200) return "bg-emerald-600 text-white";
        if (num > 150) return "bg-emerald-500 text-white";
        if (num > 100) return "bg-emerald-400 text-white font-semibold";
        return "bg-emerald-200 text-emerald-900";
      }
      const percent = parseInt(val.replace("%", ""), 10);
      if (percent > 45) return "bg-emerald-400 text-white font-semibold";
      if (percent > 35) return "bg-emerald-200 text-emerald-900 font-semibold";
      return "bg-emerald-100 text-emerald-900";
    };

    return (
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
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
            <p className="text-gray-800 font-semibold mt-0.5">Average checkout drag: <span className="text-red-500">-2.1s</span></p>
          </div>
          <div className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md font-bold font-mono">
            AOV Trend: +5.8%
          </div>
        </div>
      </div>
    );
  };

  const renderFinanceMockup = () => {
    const ledgerRows = [
      { category: "Aggregated Gross Revenue", value: "$412,050", cogs: "$0", margin: "100.0%", positive: true },
      { category: "Product COGS & Fees", value: "($92,410)", cogs: "$92,410", margin: "77.5%", positive: false },
      { category: "Marketing Campaign Acquisition", value: "($112,040)", cogs: "$0", margin: "50.3%", positive: false },
      { category: "Platform & AWS COGS", value: "($12,500)", cogs: "$12,500", margin: "47.3%", positive: false },
      { category: "Net Operating Margin", value: "$195,100", cogs: "$104,910", margin: "47.3%", positive: true },
    ];

    return (
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span className="text-xs font-mono font-bold text-gray-400">LEDGER // PNL_AND_UNIT_ECONOMICS</span>
          </div>
          <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md">
            STRIPE & GA4 ALIGNED
          </span>
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-12 text-[9px] font-mono text-gray-400 font-bold uppercase tracking-wider px-2">
            <span className="col-span-5">P&L Item</span>
            <span className="col-span-3 text-right">Value</span>
            <span className="col-span-2 text-right">COGS</span>
            <span className="col-span-2 text-right">Margin</span>
          </div>

          {ledgerRows.map((row, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredLedgerRow(i)}
              onMouseLeave={() => setHoveredLedgerRow(null)}
              className={`grid grid-cols-12 items-center text-xs p-2 rounded-lg transition-all duration-150 ${
                hoveredLedgerRow === i 
                  ? "bg-slate-50 border border-slate-200" 
                  : "border border-transparent"
              } ${i === ledgerRows.length - 1 ? "bg-indigo-50/40 border-t border-indigo-100 font-bold" : ""}`}
            >
              <span className="col-span-5 font-semibold text-gray-800 truncate">{row.category}</span>
              <span className={`col-span-3 text-right font-mono font-bold ${row.positive ? "text-emerald-700" : "text-gray-700"}`}>
                {row.value}
              </span>
              <span className="col-span-2 text-right font-mono text-gray-500">{row.cogs}</span>
              <span className="col-span-2 text-right font-mono text-gray-900">{row.margin}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 pt-3.5 grid grid-cols-2 gap-3 text-center">
          <div className="p-2 bg-gray-50 rounded-lg">
            <p className="text-[9px] font-mono text-gray-400 font-bold uppercase">LTV to CAC Ratio</p>
            <p className="text-sm font-bold font-display text-indigo-700 mt-0.5">4.21x</p>
          </div>
          <div className="p-2 bg-gray-50 rounded-lg">
            <p className="text-[9px] font-mono text-gray-400 font-bold uppercase">Payback Period</p>
            <p className="text-sm font-bold font-display text-indigo-700 mt-0.5">4.8 Months</p>
          </div>
        </div>
      </div>
    );
  };

  const renderSeoMockup = () => {
    const seoKeywords = {
      all: [
        { keyword: "predictive analytics tool", rank: "#2", volume: "8,400", ctr: "12.4%", trend: "+3" },
        { keyword: "bi pipeline integration", rank: "#1", volume: "3,100", ctr: "28.1%", trend: "0" },
        { keyword: "e-commerce inventory forecast", rank: "#4", volume: "1,900", ctr: "8.2%", trend: "+5" },
        { keyword: "predicta ledger sync", rank: "#1", volume: "950", ctr: "41.0%", trend: "+1" },
      ],
      "high-intent": [
        { keyword: "predictive analytics tool", rank: "#2", volume: "8,400", ctr: "12.4%", trend: "+3" },
        { keyword: "e-commerce inventory forecast", rank: "#4", volume: "1,900", ctr: "8.2%", trend: "+5" },
      ],
      branding: [
        { keyword: "predicta ledger sync", rank: "#1", volume: "950", ctr: "41.0%", trend: "+1" },
      ],
    };

    const activeKeywords = seoKeywords[seoKeywordFilter];

    return (
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            <span className="text-xs font-mono font-bold text-gray-400">SEO_ENGINE // ORGANIC_KEYWORDS</span>
          </div>
          <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px]">
            {(["all", "high-intent", "branding"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setSeoKeywordFilter(mode)}
                className={`px-2.5 py-1 font-bold rounded-md capitalize cursor-pointer transition-all ${
                  seoKeywordFilter === mode ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                }`}
              >
                {mode === "high-intent" ? "High Intent" : mode}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-12 text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider px-2">
            <span className="col-span-5">Keyword</span>
            <span className="col-span-2 text-center">Rank</span>
            <span className="col-span-3 text-right">Volume</span>
            <span className="col-span-2 text-right">CTR</span>
          </div>

          {activeKeywords.map((item, i) => (
            <div key={i} className="grid grid-cols-12 items-center text-xs p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors animate-in fade-in duration-200">
              <span className="col-span-5 font-semibold text-gray-800 truncate">{item.keyword}</span>
              <span className="col-span-2 text-center font-mono font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-md mx-auto text-[10px]">{item.rank}</span>
              <span className="col-span-3 text-right font-mono text-gray-600">{item.volume}</span>
              <span className="col-span-2 text-right font-mono font-bold text-gray-900">{item.ctr}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-2.5 bg-gray-50 rounded-xl">
              <span className="text-[9px] font-mono font-bold text-gray-400 block uppercase">CRAWL HEALTH STATUS</span>
              <span className="text-sm font-extrabold text-emerald-600 mt-0.5 block">98/100 Healthy</span>
            </div>
            <div className="p-2.5 bg-gray-50 rounded-xl">
              <span className="text-[9px] font-mono font-bold text-gray-400 block uppercase">TOTAL IMPRESSIONS</span>
              <span className="text-sm font-extrabold text-gray-900 mt-0.5 block">142.8k <span className="text-emerald-500 text-[10px] font-mono">(+14.2%)</span></span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const getMockup = (type: string) => {
    switch (type) {
      case "marketing":
        return renderMarketingMockup();
      case "seo":
        return renderSeoMockup();
      case "ecommerce":
        return renderEcommerceMockup();
      case "finance":
        return renderFinanceMockup();
      default:
        return null;
    }
  };

  return (
    <div className="divide-y divide-gray-100 bg-white">
      {PRODUCTS.map((product, idx) => {
        const isImageLeft = idx % 2 !== 0; 

        return (
          <section
            key={product.id}
            id={product.id}
            className={`py-20 md:py-24 relative overflow-hidden ${
              idx % 2 === 0 ? "bg-white" : "bg-brand-gray/30"
            }`}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808003_1px,transparent_1px),linear-gradient(to_bottom,#80808003_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                
                <div className={`lg:col-span-6 w-full ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gradient-to-r from-brand-orange/5 to-brand-yellow/5 rounded-3xl blur-2xl pointer-events-none" />
                    
                    <div className="relative group hover:scale-[1.01] transition-transform duration-300">
                      {getMockup(product.mockupType)}
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-6 ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}>
                  
                  <div className="inline-flex items-center space-x-1.5 bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/10">
                    <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-orange">
                      {product.eyebrow}
                    </span>
                  </div>

                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
                    {product.title}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="space-y-3.5 pt-2">
                    {product.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4">
                    <button
                      onClick={onOpenDemo}
                      className="inline-flex items-center space-x-2 text-brand-orange hover:text-brand-orange/80 font-bold text-sm sm:text-base group transition-colors cursor-pointer"
                    >
                      <span>{product.ctaText}</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
