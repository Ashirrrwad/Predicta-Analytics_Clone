import { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, Check, Search, BarChart3, Globe, ShieldCheck } from "lucide-react";
// @ts-ignore
import seoIllustration from "../assets/images/seo_analytics_illustration_1784360023493.jpg";

interface Props {
  onOpenDemo: () => void;
  onNavigateToSub: (sub: string) => void;
}

export default function SeoReportingView({ onOpenDemo, onNavigateToSub }: Props) {
  const [activeTab, setActiveTab] = useState<"keywords" | "audits" | "backlinks">("keywords");

  const seoMockStats = {
    keywords: {
      total: "24.8K",
      top3: "1,420",
      change: "+148",
      avgPosition: "11.4",
      rows: [
        { query: "business intelligence dashboard", volume: "12,400", difficulty: "72", rank: "2" },
        { query: "white label reporting engine", volume: "3,800", difficulty: "48", rank: "1" },
        { query: "real time warehouse analytics", volume: "5,100", difficulty: "65", rank: "4" },
      ]
    },
    audits: {
      total: "94/100 Health",
      top3: "0 Critical Errors",
      change: "24 Warnings",
      avgPosition: "0.2s TTFB",
      rows: [
        { query: "Mobile Responsiveness", volume: "Pass", difficulty: "100/100", rank: "Perfect" },
        { query: "SSL & Securing Check", volume: "Pass", difficulty: "SOC2 Compliant", rank: "Secure" },
        { query: "Structured Schema.org JSON-LD", volume: "Warning", difficulty: "Missing breadcrumbs", rank: "Needs Review" },
      ]
    },
    backlinks: {
      total: "148.2K",
      top3: "82 Authority",
      change: "+1.2K New",
      avgPosition: "420 Domains",
      rows: [
        { query: "news.techindustry.com", volume: "DR 88", difficulty: "Editorial Link", rank: "Follow" },
        { query: "developer.blogspace.org", volume: "DR 75", difficulty: "Resource List", rank: "Follow" },
        { query: "saasreviews.net", volume: "DR 62", difficulty: "Review Integration", rank: "Follow" },
      ]
    }
  };

  const activeStats = seoMockStats[activeTab];

  const valueProps = [
    "Live API synchronization with Google Search Console & Bing Webmaster Tools",
    "Automated SEO rank position tracking and SERP feature history logging",
    "On-page technical site health and core web vitals crawlers",
    "Full custom branding under your own domain for client deliverables",
  ];

  return (
    <div className="animate-in fade-in duration-300">
      <section className="relative overflow-hidden bg-white pt-24 pb-20 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-1.5 bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/15 animate-pulse duration-[3000ms]">
                <Search className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-orange">
                  SEO & VISIBILITY REPORTING
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-tight">
                SEO & Search <br />
                <span className="text-brand-orange">Reporting Engine</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
                Unlock deep organic visibility patterns without building raw database query layers. Predicta’s search-focused architecture aggregates click volume, ranking shifts, page-speed crawlers, and link portfolios in one cohesive system.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenDemo}
                  className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Request Visibility Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-4 border-l border-gray-200 pl-4 py-1">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono font-extrabold text-gray-800 uppercase tracking-widest">
                      1-CLICK CONNECT
                    </span>
                    <span className="block text-[9px] font-medium text-gray-400">
                      Search Console & Bing
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src={seoIllustration} 
                  alt="SEO Performance Analytics Illustration" 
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
                      <span className="text-xs font-mono font-bold text-gray-400">SEO_PORTFOLIO // LIVE_CRAWL</span>
                    </div>
                    
                    <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px]">
                      <button
                        onClick={() => setActiveTab("keywords")}
                        className={`px-2.5 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeTab === "keywords" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Keywords
                      </button>
                      <button
                        onClick={() => setActiveTab("audits")}
                        className={`px-2.5 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeTab === "audits" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Site Audit
                      </button>
                      <button
                        onClick={() => setActiveTab("backlinks")}
                        className={`px-2.5 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeTab === "backlinks" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Backlinks
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">
                        {activeTab === "keywords" ? "Total Keywords" : activeTab === "audits" ? "Audit Health" : "Backlinks Count"}
                      </p>
                      <p className="text-xs font-black text-gray-800 mt-0.5">{activeStats.total}</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">
                        {activeTab === "keywords" ? "Top 3 Rank" : activeTab === "audits" ? "Critical Issues" : "Domain Rating"}
                      </p>
                      <p className="text-xs font-black text-emerald-600 mt-0.5">{activeStats.top3}</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">Net Gain</p>
                      <p className="text-xs font-black text-brand-orange mt-0.5">{activeStats.change}</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">
                        {activeTab === "keywords" ? "Avg Pos" : activeTab === "audits" ? "Loading Speed" : "Referring Domains"}
                      </p>
                      <p className="text-[10px] font-black text-indigo-600 mt-0.5 truncate">{activeStats.avgPosition}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] text-gray-400 font-bold uppercase font-mono tracking-wider">
                      {activeTab === "keywords" ? "High Value Keyword Targets" : activeTab === "audits" ? "Diagnostic Crawl Logs" : "Top Referral Sources"}
                    </p>
                    <div className="space-y-1.5 text-xs">
                      {activeStats.rows.map((row, i) => (
                        <div key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg text-gray-700">
                          <span className="font-semibold truncate max-w-[170px]">{row.query}</span>
                          <div className="flex space-x-3 text-[10px] font-mono text-gray-500">
                            <span>{activeTab === "keywords" ? "Vol:" : activeTab === "audits" ? "Status:" : "Rating:"} <b>{row.volume}</b></span>
                            <span>{activeTab === "keywords" ? "Pos:" : activeTab === "audits" ? "Issue:" : "Link:"} <b className="text-brand-orange">{row.rank}</b></span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-gray/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1A1A]">
              Full Suite Search & Acquisition Pillars
            </h2>
            <div className="w-12 h-1 bg-brand-orange mx-auto rounded-full" />
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              We connect paid visibility pipelines, multi-network social metrics, and agency white-label portals inside a unified, secure database topology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-brand-orange/20 hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1A1A1A]">PPC Reporting</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Automate cross-platform Google, Bing, and Meta ads dashboards to track actual ROAS and ROI performance on the fly.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-gray-50">
                <button
                  onClick={() => onNavigateToSub("ppc")}
                  className="text-brand-orange font-bold text-xs uppercase tracking-wider flex items-center space-x-1 hover:space-x-2 transition-all cursor-pointer focus:outline-none"
                >
                  <span>Explore PPC Reports</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-brand-orange/20 hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1A1A1A]">Social Media Reporting</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Centralize statistics across Instagram, TikTok, and LinkedIn to analyze user sentiment, reach, and organic follower growth.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-gray-50">
                <button
                  onClick={() => onNavigateToSub("social")}
                  className="text-indigo-600 font-bold text-xs uppercase tracking-wider flex items-center space-x-1 hover:space-x-2 transition-all cursor-pointer focus:outline-none"
                >
                  <span>Explore Social Reports</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-brand-orange p-8 rounded-2xl shadow-xs flex flex-col justify-between text-white hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white/20 text-white flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">White Label SEO</h3>
                <p className="text-xs text-orange-100 leading-relaxed font-medium">
                  Deliver beautiful technical rankings and on-page crawl audits directly hosted on your custom domain, branded to your unique agency guidelines.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/20">
                <button
                  onClick={() => onNavigateToSub("white-label")}
                  className="text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-1 hover:space-x-2 transition-all cursor-pointer focus:outline-none"
                >
                  <span>Explore White Label Systems</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-2.5 py-1 rounded-md">
                INTELLIGENT INSIGHTS
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight leading-tight">
                Search Performance Analytics <br />
                <span className="text-brand-orange">Engineered for Technical Clarity</span>
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                Predicta’s indexing engines keep you ahead of search algorithm shifts. We cross-reference click volume trends against core crawling bottlenecks, backlink profile growth curves, and page rendering diagnostics to provide actual, quantifiable suggestions.
              </p>
              <button
                onClick={onOpenDemo}
                className="bg-[#1A1A1A] text-white hover:bg-black font-bold px-5 py-2.5 rounded-lg text-xs transition-all inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Book Technical SEO Session</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-6 bg-brand-gray/20 rounded-3xl p-6 sm:p-8 border border-gray-150 space-y-6">
              <div>
                <h3 className="font-sans font-extrabold text-base text-[#1A1A1A] mb-2">
                  Unified Search Visibility, Automated Scheduling, Custom Portals
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  We empower SEO specialists and dynamic digital marketing agencies to present high-authority search findings directly to stakeholders:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {valueProps.map((bullet, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5">
                    <div className="bg-brand-orange/10 text-brand-orange p-0.5 rounded mt-0.5 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs text-gray-700 font-semibold leading-relaxed">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <Sparkles className="w-8 h-8 text-brand-orange mx-auto animate-pulse" />
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl max-w-2xl mx-auto tracking-tight">
            Elevate Your Search Engine Visibility Today
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
            Stop guessing rank histories and compiling disparate excels. Experience Predicta’s search-optimized reporting frameworks today.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Connect with an SEO Specialist</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
