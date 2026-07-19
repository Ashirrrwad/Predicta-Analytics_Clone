import { useState } from "react";
import { BarChart3, ArrowRight, CheckCircle2, Sparkles, Megaphone, Check, RefreshCw, Layers, CalendarRange, Clock } from "lucide-react";
// @ts-ignore
import ppcIllustration from "../assets/images/ppc_analytics_illustration_1784360036355.jpg";

interface Props {
  onOpenDemo: () => void;
}

export default function PpcReportingView({ onOpenDemo }: Props) {
  const [selectedPlatform, setSelectedPlatform] = useState<"google" | "meta" | "linkedin">("google");

  const platformData = {
    google: {
      clicks: "42,850",
      spend: "$12,450",
      ctr: "3.84%",
      roas: "4.1x",
      campaigns: [
        { name: "Search_Brand_Intent_US", cost: "$4,200", conversions: "185", roas: "5.2x" },
        { name: "PMax_High_Margin_Products", cost: "$5,800", conversions: "210", roas: "3.8x" },
        { name: "Remarketing_Web_Visitors", cost: "$2,450", conversions: "95", roas: "3.2x" },
      ],
    },
    meta: {
      clicks: "58,120",
      spend: "$18,200",
      ctr: "2.12%",
      roas: "3.8x",
      campaigns: [
        { name: "Meta_Advantage+_AOV_Boost", cost: "$9,500", conversions: "290", roas: "4.2x" },
        { name: "Prospecting_Lookalike_3%", cost: "$6,200", conversions: "145", roas: "3.4x" },
        { name: "Retargeting_Add_To_Cart", cost: "$2,500", conversions: "78", roas: "3.1x" },
      ],
    },
    linkedin: {
      clicks: "6,410",
      spend: "$8,900",
      ctr: "0.85%",
      roas: "2.6x",
      campaigns: [
        { name: "LI_ABM_Target_Enterprise", cost: "$5,100", conversions: "24", roas: "2.9x" },
        { name: "LI_InMail_Decision_Makers", cost: "$2,300", conversions: "12", roas: "2.3x" },
        { name: "LI_Sponsored_Guide_Download", cost: "$1,500", conversions: "45", roas: "2.2x" },
      ],
    },
  };

  const activeStats = platformData[selectedPlatform];

  const automatedFeatures = [
    {
      title: "Automatic",
      desc: "Automatically pulls data from all your ad platforms",
      detail: "No more API tokens expiring or manual CSV reports.",
    },
    {
      title: "Centralized",
      desc: "Centralized dashboard for easy performance tracking",
      detail: "View all major marketing funnels side by side.",
    },
    {
      title: "Real-time",
      desc: "Real-time updates keep your metrics always current",
      detail: "Your ROAS and Spend counters update continuously.",
    },
    {
      title: "Schedule",
      desc: "Schedule reports to save time and stay informed",
      detail: "Auto-deliver pixel-perfect reports to client inboxes.",
    },
  ];

  const whyChooseBullets = [
    "100% customizable reports and dashboards",
    "Seamless integration with Google Ads, Meta Ads, LinkedIn, Bing, and more",
    "White-label reports for agencies",
    "Historical performance benchmarking",
    "Built-in anomaly detection and alerts",
  ];

  const whoUses = [
    {
      title: "Agencies",
      desc: "Manage multiple clients with streamlined, white-labeled reporting layouts and shared portals.",
    },
    {
      title: "E-commerce brands",
      desc: "Track real-time checkout attribution, revenue, and ROAS by channel with high pixel precision.",
    },
    {
      title: "Startups",
      desc: "Optimize acquisition budgets instantly with granular keyword and cohort level insights.",
    },
    {
      title: "Enterprises",
      desc: "Manage large-scale multi-million dollar PPC operations with unified data pipelines.",
    },
    {
      title: "Marketing teams",
      desc: "Share highly visual performance dashboards with C-level executives in seconds.",
    },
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
                <Megaphone className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-orange">
                  PPC AUTOMATION
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-tight">
                PPC reporting tool <br />
                <span className="text-brand-orange">All Your Ads One Dashboard</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
                From Google Ads and Bing to Facebook, LinkedIn, and Amazon, our PPC reporting software ensures your data is always up-to-date, centralized, and ready for action. No more spreadsheets, no more manual updates just insights that drive results.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenDemo}
                  className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-4 border-l border-gray-200 pl-4 py-1">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono font-extrabold text-gray-800 uppercase tracking-widest">
                      API DIRECT
                    </span>
                    <span className="block text-[9px] font-medium text-gray-400">
                      Google & Meta Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src={ppcIllustration} 
                  alt="PPC Performance Analytics Illustration" 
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
                      <span className="text-xs font-mono font-bold text-gray-400">PPC_ROAS_COCKPIT // LIVE</span>
                    </div>
                    <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px]">
                      <button
                        onClick={() => setSelectedPlatform("google")}
                        className={`px-2.5 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          selectedPlatform === "google" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Google Ads
                      </button>
                      <button
                        onClick={() => setSelectedPlatform("meta")}
                        className={`px-2.5 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          selectedPlatform === "meta" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Facebook Ads
                      </button>
                      <button
                        onClick={() => setSelectedPlatform("linkedin")}
                        className={`px-2.5 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          selectedPlatform === "linkedin" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        LinkedIn
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    <div className="bg-gray-50/75 p-2.5 rounded-xl border border-gray-100">
                      <p className="text-[9px] text-gray-400 font-bold uppercase">Clicks</p>
                      <p className="text-sm font-black text-gray-800 mt-0.5">{activeStats.clicks}</p>
                    </div>
                    <div className="bg-gray-50/75 p-2.5 rounded-xl border border-gray-100">
                      <p className="text-[9px] text-gray-400 font-bold uppercase">CTR</p>
                      <p className="text-sm font-black text-gray-800 mt-0.5">{activeStats.ctr}</p>
                    </div>
                    <div className="bg-gray-50/75 p-2.5 rounded-xl border border-gray-100">
                      <p className="text-[9px] text-gray-400 font-bold uppercase">Spend</p>
                      <p className="text-sm font-black text-gray-800 mt-0.5">{activeStats.spend}</p>
                    </div>
                    <div className="bg-orange-50 p-2.5 rounded-xl border border-brand-orange/10 text-center">
                      <p className="text-[9px] text-brand-orange font-bold uppercase">ROAS</p>
                      <p className="text-sm font-black text-brand-orange mt-0.5">{activeStats.roas}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] text-gray-400 font-bold uppercase font-mono tracking-wider">Top Campaign Splitting</p>
                    <div className="space-y-1.5 text-xs">
                      {activeStats.campaigns.map((camp, i) => (
                        <div key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg text-gray-700 hover:bg-gray-100/70 transition-colors">
                          <span className="font-semibold truncate max-w-[200px]">{camp.name}</span>
                          <div className="flex space-x-3 font-mono text-[10px]">
                            <span>{camp.cost}</span>
                            <span className="text-orange-500 font-bold">{camp.roas}</span>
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
              Automated PPC Reporting Software
            </h2>
            <div className="w-12 h-1 bg-brand-orange mx-auto rounded-full" />
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              With our fully automated PPC reports, you’ll spend less time formatting and more time optimizing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {automatedFeatures.map((feat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-150 hover:border-brand-orange/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-5 text-brand-orange font-bold font-mono">
                    {idx === 0 && <RefreshCw className="w-5 h-5" />}
                    {idx === 1 && <Layers className="w-5 h-5" />}
                    {idx === 2 && <Clock className="w-5 h-5" />}
                    {idx === 3 && <CalendarRange className="w-5 h-5" />}
                  </div>
                  <h4 className="font-sans font-extrabold text-sm text-[#1A1A1A] uppercase tracking-wider mb-2 font-mono">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-gray-700 font-bold leading-snug mb-1">
                    {feat.desc}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    {feat.detail}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center space-x-1.5 text-[9px] font-mono tracking-widest uppercase text-brand-orange font-black">
                  <span>RS-Service Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-2.5 py-1 rounded-md">
                PLATFORM CAPABILITIES
              </span>
              <h2 className="font-display font-black text-3xl text-[#1A1A1A] tracking-tight">
                Why Choose Predicta?
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
                Our all-in-one PPC reporting platform is built for marketers, agencies, and in-house teams who need speed, clarity, and control. We integrate with all major ad platforms, CRMs, and analytics tools to provide a unified view of your ad performance.
              </p>
              <div className="space-y-3.5 pt-2">
                {whyChooseBullets.map((bullet, i) => (
                  <div key={i} className="flex items-start space-x-2.5">
                    <div className="bg-brand-orange/10 text-brand-orange p-1 rounded mt-0.5 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs text-gray-700 font-semibold leading-relaxed">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="bg-brand-gray/10 rounded-3xl p-6 sm:p-8 border border-gray-100">
                <h3 className="font-display font-black text-2xl text-[#1A1A1A] mb-6">
                  Who Uses Predicta PPC Reports?
                </h3>
                <div className="space-y-5">
                  {whoUses.map((user, i) => (
                    <div key={i} className="flex items-start space-x-3.5 p-3 rounded-xl hover:bg-white transition-colors duration-200">
                      <div className="w-8 h-8 rounded-lg bg-orange-50 text-brand-orange font-bold flex items-center justify-center font-mono shrink-0 text-xs">
                        0{i + 1}
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-xs text-[#1A1A1A] mb-0.5">{user.title}</h4>
                        <p className="text-[11px] text-gray-500 leading-relaxed font-medium">{user.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <Sparkles className="w-8 h-8 text-brand-orange animate-pulse" />
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
              Get Predicta Analytics Reports Today / Fully Automated PPC Reports
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Predicta Analytics brings together everything you need in one place from performance tracking and PPC analysis to white-label reporting and smart alerts. Say goodbye to manual work with our PPC reporting tool, and step into a world of fully automated PPC reports.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs font-semibold text-gray-300">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span>Centralized PPC dashboard</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span>Custom branding and scheduling</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span>Real-time, automated insights</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span>Built-in intelligence for smarter decisions</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 text-left lg:text-right space-y-3">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-8 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg inline-flex items-center space-x-2 cursor-pointer w-full justify-center lg:w-auto"
            >
              <span>BOOK A FREE DEMO</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-gray-400 leading-normal">
              Discover how our digital marketing Analytics & Reporting Solutions can transform your business.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
