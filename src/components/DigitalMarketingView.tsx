import { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, Check, BarChart3, TrendingUp, ShoppingBag, DollarSign, Search, Calendar, ChevronDown, Filter } from "lucide-react";
// @ts-ignore
import marketingIllustration from "../assets/images/ppc_analytics_illustration_1784360036355.jpg";

interface Props {
  onOpenDemo: () => void;
  onNavigateToSub: (sub: string) => void;
}

export default function DigitalMarketingView({ onOpenDemo, onNavigateToSub }: Props) {
  const [activeTab, setActiveTab] = useState<"summary" | "facebook" | "instagram" | "linkedin" | "content">("summary");
  const [subTab, setSubTab] = useState<"insights" | "engagement" | "demographics">("insights");

  const valueProps = [
    "Omnichannel sync with major search, social, and programmatical ad platforms",
    "Customer Lifetime Value (LTV) cohort and cohort analysis layers",
    "Attribution matching algorithm to resolve multi-touch user journeys",
    "SOC2-certified, completely secure data isolation pipelines",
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
            
            {/* Hero Left */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-1.5 bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/15 animate-pulse duration-[3000ms]">
                <BarChart3 className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-orange">
                  DIGITAL MARKETING PLATFORM
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-tight">
                Unify Your Full <br />
                <span className="text-brand-orange">Marketing Stack</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
                Say goodbye to fragmented metrics and manual spreadsheet syncs. Predicta Analytics delivers a single, robust, real-time operating environment connecting paid acquisition channels, organic reach, and downstream cash flow.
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
                      SOC2 CERTIFIED
                    </span>
                    <span className="block text-[9px] font-medium text-gray-400">
                      Enterprise Grade Security
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src={marketingIllustration} 
                  alt="Digital Marketing Overview Illustration" 
                  className="w-full h-auto rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-2xl blur-xl" />
                <div className="relative bg-white rounded-2xl p-5 border border-gray-150 shadow-xl space-y-4">
                  <div className="bg-white rounded-xl border border-gray-150 overflow-hidden shadow-sm">
                    <div className="bg-[#7A2E9F] px-4 py-2.5 flex items-center justify-between">
                      <h3 className="text-[10px] font-bold text-white tracking-wider uppercase font-mono">Connected Accounts</h3>
                      <div className="flex space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/85 animate-pulse" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50/40">
                      <div className="grid grid-cols-3 gap-2">
                        
                        {/* Facebook Card */}
                        <button 
                          onClick={() => setActiveTab("facebook")}
                          className={`bg-white rounded-lg p-2 text-left transition-all duration-300 ${
                            activeTab === "facebook" ? "border-[#7A2E9F] ring-1 ring-[#7A2E9F]/10 scale-[1.01]" : "border-gray-200/60 hover:border-gray-300"
                          } ${activeTab !== "summary" && activeTab !== "facebook" ? "opacity-60" : ""}`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-black font-display text-gray-900">525</span>
                            <div className="w-5 h-5 rounded bg-[#3b5998] flex items-center justify-center text-white shrink-0">
                              <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current">
                                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
                              </svg>
                            </div>
                          </div>
                          <span className="block text-[8px] font-bold text-gray-400 leading-none">Followers</span>
                          <span className="block text-[8px] font-mono font-bold text-emerald-600 mt-0.5 leading-none">↗ 8.5%</span>
                        </button>

                        {/* Instagram Card */}
                        <button 
                          onClick={() => setActiveTab("instagram")}
                          className={`bg-white rounded-lg p-2 text-left transition-all duration-300 ${
                            activeTab === "instagram" ? "border-[#7A2E9F] ring-1 ring-[#7A2E9F]/10 scale-[1.01]" : "border-gray-200/60 hover:border-gray-300"
                          } ${activeTab !== "summary" && activeTab !== "instagram" ? "opacity-60" : ""}`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-black font-display text-gray-900">6.0K</span>
                            <div className="w-5 h-5 rounded bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-white shrink-0">
                              <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-none stroke-current" strokeWidth="2.5">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                              </svg>
                            </div>
                          </div>
                          <span className="block text-[8px] font-bold text-gray-400 leading-none">Followers</span>
                          <span className="block text-[8px] font-mono font-bold text-rose-500 mt-0.5 leading-none">↓ 3.2%</span>
                        </button>

                        {/* LinkedIn Card */}
                        <button 
                          onClick={() => setActiveTab("linkedin")}
                          className={`bg-white rounded-lg p-2 text-left transition-all duration-300 ${
                            activeTab === "linkedin" ? "border-[#7A2E9F] ring-1 ring-[#7A2E9F]/10 scale-[1.01]" : "border-gray-200/60 hover:border-gray-300"
                          } ${activeTab !== "summary" && activeTab !== "linkedin" ? "opacity-60" : ""}`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-black font-display text-gray-900">2.6K</span>
                            <div className="w-5 h-5 rounded bg-[#0077b5] flex items-center justify-center text-white shrink-0">
                              <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current">
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                              </svg>
                            </div>
                          </div>
                          <span className="block text-[8px] font-bold text-gray-400 leading-none">Followers</span>
                          <span className="block text-[8px] font-mono font-bold text-emerald-600 mt-0.5 leading-none">↗ 4.8%</span>
                        </button>

                      </div>
                    </div>
                  </div>

                  {/* Segmented Tab Row */}
                  <div className="bg-gray-100 p-1 rounded-xl">
                    <div className="grid grid-cols-3 gap-1 text-center">
                      
                      {/* Page Insights Tab */}
                      <button
                        onClick={() => setSubTab("insights")}
                        className={`py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          subTab === "insights" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700 bg-transparent"
                        }`}
                      >
                        Insights
                      </button>

                      {/* Post Engagement Tab */}
                      <button
                        onClick={() => setSubTab("engagement")}
                        className={`py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          subTab === "engagement" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700 bg-transparent"
                        }`}
                      >
                        Engagement
                      </button>

                      <button
                        onClick={() => setSubTab("demographics")}
                        className={`py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          subTab === "demographics" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700 bg-transparent"
                        }`}
                      >
                        Demographics
                      </button>

                    </div>
                  </div>

                  {subTab === "insights" ? (
                    <div className="space-y-4">
                      
                      <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-xs">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-[10px] font-extrabold text-gray-800 uppercase tracking-wider">Audience Growth</h4>
                          <span className="text-[8px] font-bold text-gray-400 font-mono">Jan - Jun 2025</span>
                        </div>

                        <div className="h-28 relative">
                          <svg viewBox="0 0 500 130" className="w-full h-full overflow-visible">
                            <line x1="0" y1="20" x2="500" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                            <line x1="0" y1="60" x2="500" y2="60" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                            <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />

                            {[
                              { label: "Jan", organic: 35, paid: 25, lost: 8 },
                              { label: "Feb", organic: 45, paid: 20, lost: 11 },
                              { label: "March", organic: 40, paid: 24, lost: 14 },
                              { label: "April", organic: 55, paid: 15, lost: 9 },
                              { label: "May", organic: 62, paid: 12, lost: 13 },
                              { label: "June", organic: 48, paid: 32, lost: 16 },
                            ].map((item, idx) => {
                              const barWidth = 16;
                              const spacing = 72;
                              const x = 40 + idx * spacing;

                              const hOrganic = item.organic;
                              const hPaid = item.paid;
                              const hLost = item.lost;

                              // Stack offsets
                              const yOrganic = 110 - hOrganic;
                              const yPaid = yOrganic - hPaid;
                              const yLost = yPaid - hLost;

                              return (
                                <g key={idx}>
                                  <rect x={x} y={yOrganic} width={barWidth} height={hOrganic} fill="#D97706" rx="1.5" />
                                  <rect x={x} y={yPaid} width={barWidth} height={hPaid} fill="#7C3AED" rx="1" />
                                  <rect x={x} y={yLost} width={barWidth} height={hLost} fill="#EC4899" rx="0.5" />
                                </g>
                              );
                            })}
                          </svg>

                          <div className="absolute -bottom-1 left-0 right-0 flex justify-between px-8 text-[8px] font-bold text-gray-400 font-mono">
                            <span>Jan</span>
                            <span>Feb</span>
                            <span>Mar</span>
                            <span>Apr</span>
                            <span>May</span>
                            <span>Jun</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-center space-x-4 pt-3 mt-3 border-t border-gray-50 text-[9px] font-bold text-gray-500">
                          <div className="flex items-center space-x-1">
                            <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                            <span>Organic</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                            <span>Paid</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="w-2 h-2 rounded-full bg-[#EC4899]" />
                            <span>Lost</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-xs overflow-hidden">
                        <div className="bg-[#2D2D2D] -mx-4 -mt-4 px-4 py-2 border-b border-gray-800 flex justify-between items-center">
                          <h4 className="text-[10px] font-bold text-white uppercase tracking-wider font-mono">Content Reach</h4>
                          <span className="text-[10px] text-brand-orange font-bold font-mono">35.2K Reach</span>
                        </div>

                        <div className="relative h-40 w-full flex items-center justify-center pt-3">
                          <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
                            <circle cx="60" cy="60" r="42" fill="transparent" stroke="#f3f4f6" strokeWidth="10" />
                            <circle cx="60" cy="60" r="42" fill="transparent" stroke="#D97706" strokeWidth="10" strokeDasharray="146.2 263.89" strokeDashoffset="0" strokeLinecap="round" />
                            <circle cx="60" cy="60" r="42" fill="transparent" stroke="#7C3AED" strokeWidth="10" strokeDasharray="95.5 263.89" strokeDashoffset="-146.2" strokeLinecap="round" />
                            <circle cx="60" cy="60" r="42" fill="transparent" stroke="#FED7AA" strokeWidth="10" strokeDasharray="22.2 263.89" strokeDashoffset="-241.7" strokeLinecap="round" />
                          </svg>

                          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pt-3">
                            <span className="text-lg font-black text-gray-900 font-display">35,216</span>
                            <span className="text-[8px] text-gray-400 font-bold uppercase font-mono">Reach</span>
                          </div>

                          <div className="absolute top-[10%] left-[8%] bg-[#1C1C1E] text-white text-[8px] font-bold font-mono px-1 rounded shadow">
                            Video: 2,947
                          </div>
                          <div className="absolute bottom-[10%] left-[6%] bg-[#1C1C1E] text-white text-[8px] font-bold font-mono px-1 rounded shadow">
                            Carousel: 12,754
                          </div>
                          <div className="absolute bottom-[12%] right-[6%] bg-[#1C1C1E] text-white text-[8px] font-bold font-mono px-1 rounded shadow">
                            Image: 19,515
                          </div>
                        </div>

                        <div className="flex items-center justify-around text-[9px] font-bold text-gray-500 pt-3 border-t border-gray-50">
                          <div className="flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                            <span>Image</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FED7AA]" />
                            <span>Video</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
                            <span>Carousel</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  ) : subTab === "engagement" ? (
                    <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-xs">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-extrabold text-gray-800 uppercase">Social Engagement Curve</span>
                        <span className="text-[8px] font-bold text-gray-400 font-mono bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded">6 Month View</span>
                      </div>

                      <div className="h-40 relative mt-4">
                        <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                          <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                          <line x1="0" y1="75" x2="500" y2="75" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                          <line x1="0" y1="120" x2="500" y2="120" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />

                          {/* Facebook Line */}
                          <path d="M 30,120 C 110,110 190,95 270,75 C 340,60 410,40 470,35" fill="none" stroke="#3b5998" strokeWidth="2.5" strokeLinecap="round" />
                          {/* Instagram Line */}
                          <path d="M 30,105 C 110,100 190,85 270,80 C 340,75 410,65 470,55" fill="none" stroke="#ee2a7b" strokeWidth="2.5" strokeLinecap="round" />
                          {/* LinkedIn Line */}
                          <path d="M 30,85 C 110,95 190,105 270,95 C 340,85 410,60 470,85" fill="none" stroke="#0077b5" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>

                        <div className="absolute -bottom-1 left-0 right-0 flex justify-between px-2 text-[8px] font-bold text-gray-400 font-mono">
                          <span>Jan</span>
                          <span>Feb</span>
                          <span>Mar</span>
                          <span>Apr</span>
                          <span>May</span>
                          <span>Jun</span>
                        </div>
                      </div>

                      <div className="flex justify-around text-[9px] font-bold text-gray-500 pt-3 border-t border-gray-50">
                        <span className="text-[#3b5998]">● Facebook</span>
                        <span className="text-[#ee2a7b]">● Instagram</span>
                        <span className="text-[#0077b5]">● LinkedIn</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-xs">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-extrabold text-gray-800 uppercase">Audience Demographics</span>
                        <span className="text-[8px] font-bold text-gray-400 font-mono">Global distribution</span>
                      </div>

                      <div className="space-y-3.5 text-xs font-bold text-gray-700">
                        <div>
                          <div className="flex justify-between text-[10px] mb-1">
                            <span>18 - 24 years</span>
                            <span className="font-mono">42.8%</span>
                          </div>
                          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-[#7C3AED] rounded-full" style={{ width: "42.8%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] mb-1">
                            <span>25 - 34 years</span>
                            <span className="font-mono">36.2%</span>
                          </div>
                          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-[#7C3AED] rounded-full" style={{ width: "36.2%" }} />
                          </div>
                        </div>
                        <div className="pt-2 border-t border-gray-50">
                          <h5 className="text-[9px] text-gray-400 uppercase tracking-wider font-mono mb-2">Top Countries</h5>
                          <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600">
                            <div className="flex justify-between bg-gray-50 p-1 px-2 rounded font-medium">
                              <span>🇺🇸 USA</span>
                              <span className="font-bold">45.2%</span>
                            </div>
                            <div className="flex justify-between bg-gray-50 p-1 px-2 rounded font-medium">
                              <span>🇬🇧 UK</span>
                              <span className="font-bold">18.4%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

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
              Integrated Growth Infrastructure
            </h2>
            <div className="w-12 h-1 bg-brand-orange mx-auto rounded-full" />
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              Digital Marketing at Predicta encapsulates three core pillars: transactional checkout intelligence, operational ledger synchronization, and robust Search Engine visibility reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-brand-orange/20 hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1A1A1A]">E-Commerce Analytics</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Track dynamic user checkouts, cohort retention rates, abandoned cart trends, and direct advertising-to-revenue contribution indices.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-gray-50">
                <button
                  onClick={() => onNavigateToSub("ecommerce")}
                  className="text-brand-orange font-bold text-xs uppercase tracking-wider flex items-center space-x-1 hover:space-x-2 transition-all cursor-pointer focus:outline-none"
                >
                  <span>Explore E-Commerce</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-brand-orange/20 hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1A1A1A]">Financial Analytics</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Align cash-on-hand ledgers and direct billing platform hooks with marketing investments to calculate precise operational profitability.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-gray-50">
                <button
                  onClick={() => onNavigateToSub("finance")}
                  className="text-indigo-600 font-bold text-xs uppercase tracking-wider flex items-center space-x-1 hover:space-x-2 transition-all cursor-pointer focus:outline-none"
                >
                  <span>Explore Finance</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#1A1A1A] p-8 rounded-2xl shadow-xs flex flex-col justify-between text-white hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-orange/20 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/25 text-brand-orange flex items-center justify-center">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">SEO & Search Reporting</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-medium">
                  Monitor search engine visibility trends, keyword rankings, PPC ad efficiency, and white-label client-facing dashboard portals.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10">
                <button
                  onClick={() => onNavigateToSub("seo-reporting")}
                  className="text-brand-orange font-bold text-xs uppercase tracking-wider flex items-center space-x-1 hover:space-x-2 transition-all cursor-pointer focus:outline-none"
                >
                  <span>View SEO Reporting Portal</span>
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
                Unified Analytical Models <br />
                <span className="text-brand-orange">Optimized for Enterprise Scale</span>
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                Predicta eliminates the noise of siloed platforms. We aggregate ad networks, conversion tracking codes, offline sales systems, and ledger logs into normalized storage arrays. This ensures clean, cross-channel reporting at sub-second query latency.
              </p>
              <button
                onClick={onOpenDemo}
                className="bg-[#1A1A1A] text-white hover:bg-black font-bold px-5 py-2.5 rounded-lg text-xs transition-all inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Request Core Architecture Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-6 bg-brand-gray/20 rounded-3xl p-6 sm:p-8 border border-gray-150 space-y-6">
              <div>
                <h3 className="font-sans font-extrabold text-base text-[#1A1A1A] mb-2">
                  Built for Speed, Compliance, and Absolute Clarity
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  We empower growth teams to calculate accurate Customer Acquisition Cost (CAC), Lifetime Value (LTV), and real-time operational ROAS on a fully automated daily ingestion schedule:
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
            Take Control of Your Digital Marketing Yield
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
            Ditch fragile excel templates and manual daily reporting. Experience the Predicta platform today and transform how your company values its ad dollars.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Connect with a Growth Engineer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
