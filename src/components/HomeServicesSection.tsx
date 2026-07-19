import { useState } from "react";
// @ts-ignore
import financialIllustration from "../assets/images/financial_analytics_illustration_1784359521407.jpg";
import { 
  ArrowRight, 
  Check, 
  Target, 
  ShoppingBag, 
  Landmark,
  Facebook,
  Instagram,
  Linkedin,
  Calendar,
  ChevronDown,
  BarChart2,
  Users,
  Eye,
  Globe,
  TrendingUp,
  SlidersHorizontal,
  Share2,
  MessageSquare,
  ThumbsUp,
  Search,
  Settings,
  Lock,
  RefreshCw,
  MapPin,
  Activity,
  Percent,
  DollarSign
} from "lucide-react";

interface HomeServicesSectionProps {
  onPageChange: (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact", subItem?: string) => void;
}

export default function HomeServicesSection({ onPageChange }: HomeServicesSectionProps) {
  const [marketingTab, setMarketingTab] = useState<"insights" | "engagement" | "demographics">("insights");
  const [ecomTab, setEcomTab] = useState<"sales" | "inventory" | "refunds" | "customers" | "revenue" | "performance" | "settings">("sales");
  const [ecomSearch, setEcomSearch] = useState("");
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [selectedStat, setSelectedStat] = useState<string | null>(null);

  const tools = [
    {
      id: "digital-marketing",
      title: "Digital Marketing Reporting Tool",
      icon: <Target className="w-6 h-6 text-brand-orange" />,
      tag: "Marketing Solutions",
      subtitle: "Gain 360° View of your digital campaigns by connecting SEO, PPC, and social media platforms. Predicta Analytics enables marketing teams to:",
      bullets: [
        "Consolidate data from tools like Google Analytics 4 (GA4), Meta Ads, and Google Ads",
        "Monitor KPIs across all channels from one dashboard",
        "Track ROI and campaign performance with an interactive scorecard",
        "Automate recurring client reports with just a few clicks"
      ],
      description: "Whether you’re managing in-house campaigns or working with agencies, Predicta Analytics is the go-to digital marketing reporting software to showcase your impact.",
      ctaText: "Learn More about Digital Marketing Tool",
      subpage: "digital-marketing"
    },
    {
      id: "ecommerce-analytics",
      title: "E-Commerce Analytics Tool",
      icon: <ShoppingBag className="w-6 h-6 text-brand-orange" />,
      tag: "Retail & DTC",
      subtitle: "Drive smarter decisions with advanced e-commerce analytics tools that help you understand customer behaviour, optimise inventory, and boost conversions. With easy integration for platforms like Shopify, WooCommerce, and Magento, Predicta Analytics empowers online retailers to:",
      bullets: [
        "Analyze sales trends by region and time",
        "Segment and profile high-value customers",
        "Identify top-performing products",
        "Optimize marketing spend for better ROI"
      ],
      description: "This marketing analytics platform is ideal for DTC and multi-brand retailers looking to scale with confidence.",
      ctaText: "Learn More about E-Commerce Analytics Tool",
      subpage: "ecommerce"
    },
    {
      id: "financial-analytics",
      title: "Financial Analytics Tool",
      icon: <Landmark className="w-6 h-6 text-brand-orange" />,
      tag: "Accounting & CFO Support",
      subtitle: "Predicta Analytics serves as both a reliable financial analytics tool and reporting software, making it ideal for CFOs and financial planners. Easily sync your data from QuickBooks, MYOB, and Xero to:",
      bullets: [
        "Create automated profit and loss statements",
        "Monitor cash flow and expense ratios",
        "Track accounts receivable/payable",
        "Compare historical trends with customizable KPIs"
      ],
      description: "With centralised reporting and audit-ready dashboards, Predicta Analytics simplifies complex financial decision-making.",
      ctaText: "Learn More about Financial Analytics Tool",
      subpage: "finance"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-gray-100">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808001_1px,transparent_1px),linear-gradient(to_bottom,#80808001_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-brand-orange font-bold tracking-[0.2em] text-xs uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
            Our Core Products & Services
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] tracking-tight leading-tight">
            E-Business Analytics Frameworks
          </h2>
          <p className="text-gray-500 text-base sm:text-lg leading-relaxed font-medium">
            Explore our specialized data suites crafted for rapid sync, multi-platform analysis, and automated reporting.
          </p>
        </div>

        <div className="space-y-28">
          {tools.map((tool, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={tool.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                <div className={`lg:col-span-5 space-y-6 ${isEven ? "" : "lg:order-2"}`}>
                  
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 bg-brand-orange/5 text-brand-orange rounded-xl flex items-center justify-center border border-brand-orange/10 shadow-xs">
                      {tool.icon}
                    </div>
                    <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/5 px-3 py-1 rounded-md border border-brand-orange/10">
                      {tool.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A] tracking-tight">
                    {tool.title}
                  </h3>
                  
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                    {tool.subtitle}
                  </p>

                  <ul className="space-y-3">
                    {tool.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-2.5 text-xs font-medium text-gray-700">
                        <div className="w-5 h-5 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[3px]" />
                        </div>
                        <span className="pt-0.5" id={`bullet-${tool.id}-${bIdx}`}>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-semibold italic border-l-2 border-brand-orange/30 pl-4 bg-brand-orange/[0.01] py-2 rounded-r-lg">
                    {tool.description}
                  </p>

                  <div className="pt-4">
                    <button
                      onClick={() => onPageChange("products", tool.subpage)}
                      className="bg-[#1A1A1A] hover:bg-brand-orange hover:shadow-brand-orange/10 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center space-x-2 cursor-pointer shadow-lg active:scale-95 transition-all"
                    >
                      <span>{tool.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>

                <div className={`lg:col-span-7 ${isEven ? "" : "lg:order-1"}`}>
                  
                  {tool.id === "digital-marketing" ? (
                    <div className="bg-[#F8F9FC] border border-gray-200 rounded-3xl p-5 sm:p-6 shadow-xl space-y-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="bg-white rounded-2xl border border-gray-150/80 shadow-sm overflow-hidden">
                        <div className="bg-[#7A2E9F] px-4 py-2 flex items-center justify-between">
                          <span className="text-[11px] font-extrabold text-white uppercase tracking-wider">Connected Accounts</span>
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                        </div>

                        {/* Accounts grid */}
                        <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                          
                          {/* Facebook Item */}
                          <div className="bg-[#FAFAFC] border border-gray-100 rounded-xl p-3 flex flex-col justify-between">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="flex items-center space-x-1">
                                  <span className="text-xl font-black text-gray-900 font-display">525</span>
                                  <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-1 rounded">↗ 8.5%</span>
                                </div>
                                <span className="text-[9px] font-bold text-gray-400">Total Followers</span>
                              </div>
                              <div className="w-7 h-7 rounded-lg bg-[#3b5998] flex items-center justify-center text-white shrink-0">
                                <Facebook className="w-4 h-4 fill-current" />
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1 pt-2 border-t border-gray-100/70 text-[8px] text-gray-400 font-bold">
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">Reach</span>
                                <span className="block text-gray-800 font-mono mt-0.5">4507</span>
                              </div>
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">Visits</span>
                                <span className="block text-gray-800 font-mono mt-0.5">658</span>
                              </div>
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">New</span>
                                <span className="block text-emerald-600 font-mono mt-0.5">36</span>
                              </div>
                            </div>
                          </div>

                          {/* Instagram Item */}
                          <div className="bg-[#FAFAFC] border border-gray-100 rounded-xl p-3 flex flex-col justify-between">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="flex items-center space-x-1">
                                  <span className="text-xl font-black text-gray-900 font-display">6045</span>
                                  <span className="text-[8px] font-bold text-rose-500 bg-rose-50 px-1 rounded">↘ 3.2%</span>
                                </div>
                                <span className="text-[9px] font-bold text-gray-400">Total Followers</span>
                              </div>
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-white shrink-0">
                                <Instagram className="w-4 h-4" />
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1 pt-2 border-t border-gray-100/70 text-[8px] text-gray-400 font-bold">
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">Reach</span>
                                <span className="block text-gray-800 font-mono mt-0.5">430</span>
                              </div>
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">Visits</span>
                                <span className="block text-gray-800 font-mono mt-0.5">652</span>
                              </div>
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">New</span>
                                <span className="block text-emerald-600 font-mono mt-0.5">28</span>
                              </div>
                            </div>
                          </div>

                          {/* LinkedIn Item */}
                          <div className="bg-[#FAFAFC] border border-gray-100 rounded-xl p-3 flex flex-col justify-between">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="flex items-center space-x-1">
                                  <span className="text-xl font-black text-gray-900 font-display">2653</span>
                                  <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-1 rounded">↗ 4.8%</span>
                                </div>
                                <span className="text-[9px] font-bold text-gray-400">Total Followers</span>
                              </div>
                              <div className="w-7 h-7 rounded-lg bg-[#0077b5] flex items-center justify-center text-white shrink-0">
                                <Linkedin className="w-4 h-4 fill-current" />
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1 pt-2 border-t border-gray-100/70 text-[8px] text-gray-400 font-bold">
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">Reach</span>
                                <span className="block text-gray-800 font-mono mt-0.5">156</span>
                              </div>
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">Visits</span>
                                <span className="block text-gray-800 font-mono mt-0.5">560</span>
                              </div>
                              <div>
                                <span className="block text-[7px] text-gray-400 uppercase">New</span>
                                <span className="block text-emerald-600 font-mono mt-0.5">32</span>
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>

                      <div className="bg-white border border-gray-150 p-1 rounded-xl flex items-center justify-between">
                        {[
                          { id: "insights", label: "Page Insights", icon: <BarChart2 className="w-3.5 h-3.5" /> },
                          { id: "engagement", label: "Post Engagement", icon: <MessageSquare className="w-3.5 h-3.5" /> },
                          { id: "demographics", label: "Demographics", icon: <Globe className="w-3.5 h-3.5" /> },
                        ].map((item) => {
                          const isActive = marketingTab === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => setMarketingTab(item.id as any)}
                              className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                isActive 
                                  ? "bg-[#7A2E9F]/10 text-[#7A2E9F]" 
                                  : "text-gray-400 hover:text-gray-700"
                              }`}
                            >
                              {item.icon}
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {marketingTab === "insights" && (
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                          
                          <div className="md:col-span-5 bg-white border border-gray-150 rounded-2xl p-4 shadow-xs space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-extrabold text-gray-800">Audience Growth</span>
                              <div className="flex items-center space-x-1 text-[8px] font-bold text-gray-400 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded cursor-pointer">
                                <span>1 Jan 2025 - 30 June 2025</span>
                                <ChevronDown className="w-2.5 h-2.5" />
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-1 text-[9px] py-1 bg-[#FAFAFC] rounded-lg border border-gray-50 text-center font-bold">
                              <div>
                                <span className="block text-gray-400 text-[7px] uppercase">Growth</span>
                                <span className="text-gray-800 block">2,343</span>
                                <span className="text-emerald-500 text-[6px]">↑ 28%</span>
                              </div>
                              <div>
                                <span className="block text-gray-400 text-[7px] uppercase">Follow</span>
                                <span className="text-gray-800 block">857</span>
                                <span className="text-emerald-500 text-[6px]">↑ 18%</span>
                              </div>
                              <div>
                                <span className="block text-gray-400 text-[7px] uppercase">Unfollow</span>
                                <span className="text-rose-500 block">100</span>
                                <span className="text-rose-400 text-[6px]">↓ 12%</span>
                              </div>
                            </div>

                            <div className="h-28 relative">
                              <svg viewBox="0 0 200 80" className="w-full h-full overflow-visible">
                                {/* Grid lines */}
                                <line x1="0" y1="20" x2="200" y2="20" stroke="#f1f5f9" strokeWidth="0.5" />
                                <line x1="0" y1="45" x2="200" y2="45" stroke="#f1f5f9" strokeWidth="0.5" />
                                <line x1="0" y1="70" x2="200" y2="70" stroke="#f8fafc" strokeWidth="1" />

                                {[
                                  { organic: 12, paid: 24, lost: 6 },
                                  { organic: 18, paid: 32, lost: 8 },
                                  { organic: 15, paid: 28, lost: 5 },
                                  { organic: 22, paid: 40, lost: 10 },
                                  { organic: 25, paid: 45, lost: 7 },
                                  { organic: 30, paid: 52, lost: 9 }
                                ].map((item, idx) => {
                                  const barW = 5;
                                  const spacing = 30;
                                  const xPos = 15 + idx * spacing;
                                  const baseY = 70;

                                  const oH = item.organic * 0.8;
                                  const pH = item.paid * 0.8;
                                  const lH = item.lost * 0.8;

                                  return (
                                    <g key={idx}>
                                      {/* Organic (Yellow) */}
                                      <rect x={xPos} y={baseY - oH} width={barW} height={oH} fill="#F59E0B" rx="1" />
                                      {/* Paid (Purple) */}
                                      <rect x={xPos + barW + 1} y={baseY - pH} width={barW} height={pH} fill="#7A2E9F" rx="1" />
                                      {/* Lost (Orange) */}
                                      <rect x={xPos + (barW + 1) * 2} y={baseY - lH} width={barW} height={lH} fill="#E07A5F" rx="1" />
                                    </g>
                                  );
                                })}
                              </svg>
                              
                              {/* Months label */}
                              <div className="absolute -bottom-1 left-0 right-0 flex justify-between px-2 text-[7px] font-bold text-gray-400 font-mono">
                                <span>Jan</span>
                                <span>Feb</span>
                                <span>Mar</span>
                                <span>Apr</span>
                                <span>May</span>
                                <span>June</span>
                              </div>
                            </div>

                            {/* Legend details */}
                            <div className="flex items-center justify-center space-x-3 text-[7px] font-bold text-gray-400 pt-1">
                              <span className="text-[#F59E0B]">● Organic</span>
                              <span className="text-[#7A2E9F]">● Paid</span>
                              <span className="text-[#E07A5F]">● Lost</span>
                            </div>
                          </div>

                          <div className="md:col-span-7 bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between">
                            <div className="bg-[#1C1917] px-4 py-2 flex items-center justify-between">
                              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Content Reach</span>
                              <span className="text-[8px] font-mono text-gray-400">SYNCED NOW</span>
                            </div>

                            <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
                              
                              <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                                
                                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                                  
                                  <circle 
                                    cx="50" cy="50" r="35" 
                                    fill="transparent" 
                                    stroke="#7A2E9F" 
                                    strokeWidth="12" 
                                    strokeDasharray="120.9 219.9" 
                                    strokeDashoffset="0" 
                                  />

                                  <circle 
                                    cx="50" cy="50" r="35" 
                                    fill="transparent" 
                                    stroke="#E07A5F" 
                                    strokeWidth="12" 
                                    strokeDasharray="79.2 219.9" 
                                    strokeDashoffset="-120.9" 
                                  />

                                  <circle 
                                    cx="50" cy="50" r="35" 
                                    fill="transparent" 
                                    stroke="#F59E0B" 
                                    strokeWidth="12" 
                                    strokeDasharray="19.8 219.9" 
                                    strokeDashoffset="-200.1" 
                                  />
                                </svg>

                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                  <span className="text-sm font-black text-gray-900 leading-none">35,216</span>
                                  <span className="text-[7px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Total Reach</span>
                                </div>

                                <div className="absolute -top-3 -right-2 bg-[#1E293B] text-white text-[7px] font-bold px-1.5 py-0.5 rounded shadow-md z-10 flex items-center space-x-1">
                                  <span>19515k</span>
                                  <span className="w-1.5 h-1.5 bg-[#7A2E9F] rounded-full" />
                                </div>

                                <div className="absolute -bottom-3 right-0 bg-[#1E293B] text-white text-[7px] font-bold px-1.5 py-0.5 rounded shadow-md z-10 flex items-center space-x-1">
                                  <span>12754k</span>
                                  <span className="w-1.5 h-1.5 bg-[#E07A5F] rounded-full" />
                                </div>

                                <div className="absolute -bottom-2 -left-3 bg-[#1E293B] text-white text-[7px] font-bold px-1.5 py-0.5 rounded shadow-md z-10 flex items-center space-x-1">
                                  <span>2947k</span>
                                  <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full" />
                                </div>

                              </div>

                              <div className="flex-1 space-y-2.5 pl-2">
                                <div className="flex items-center justify-between text-[9px] font-bold text-gray-600">
                                  <div className="flex items-center space-x-1.5">
                                    <span className="w-2 h-2 rounded bg-[#E07A5F]" />
                                    <span>Image</span>
                                  </div>
                                  <span className="font-mono text-gray-900">12,754k</span>
                                </div>

                                <div className="flex items-center justify-between text-[9px] font-bold text-gray-600">
                                  <div className="flex items-center space-x-1.5">
                                    <span className="w-2 h-2 rounded bg-[#7A2E9F]" />
                                    <span>Video</span>
                                  </div>
                                  <span className="font-mono text-gray-900">19,515k</span>
                                </div>

                                <div className="flex items-center justify-between text-[9px] font-bold text-gray-600">
                                  <div className="flex items-center space-x-1.5">
                                    <span className="w-2 h-2 rounded bg-[#F59E0B]" />
                                    <span>Carousel Album</span>
                                  </div>
                                  <span className="font-mono text-gray-900">2,947k</span>
                                </div>
                              </div>

                            </div>
                          </div>

                        </div>
                      )}

                      {marketingTab === "engagement" && (
                        <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-xs space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-800">Top Post Engagement (Last 30 Days)</span>
                            <span className="text-[9px] font-mono font-bold bg-purple-50 text-[#7A2E9F] px-2 py-0.5 rounded">AUTO_SYNCED</span>
                          </div>

                          <div className="space-y-2.5">
                            {[
                              { title: "Predicta launches AI checkout optimizations globally!", platform: "facebook", reach: "45,210", engage: "4.82%" },
                              { title: "10 key visual charts for brand growth indexing", platform: "instagram", reach: "32,105", engage: "6.45%" },
                              { title: "How unified data reporting reduces team sync gaps", platform: "linkedin", reach: "24,500", engage: "3.42%" },
                            ].map((item, idx) => (
                              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 bg-[#FAFAFC] border border-gray-100 rounded-xl gap-2 hover:border-[#7A2E9F]/20 transition-all">
                                <div className="flex items-center space-x-2.5">
                                  {item.platform === "facebook" ? (
                                    <Facebook className="w-4 h-4 text-[#3b5998]" />
                                  ) : item.platform === "instagram" ? (
                                    <Instagram className="w-4 h-4 text-[#ee2a7b]" />
                                  ) : (
                                    <Linkedin className="w-4 h-4 text-[#0077b5]" />
                                  )}
                                  <span className="text-[11px] font-bold text-gray-700 max-w-xs truncate">{item.title}</span>
                                </div>
                                <div className="flex items-center gap-4 text-[9px] font-bold font-mono text-gray-500">
                                  <span>Reach: <b className="text-gray-900">{item.reach}</b></span>
                                  <span className="text-[#7A2E9F]">Eng. Rate: <b>{item.engage}</b></span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {marketingTab === "demographics" && (
                        <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-xs space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-800">Audience Demographics</span>
                            <span className="text-[9px] font-mono text-gray-400">INTERVAL // MONTHLY</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Top Industries</span>
                              <div className="space-y-1.5 text-[10px] font-bold text-gray-700">
                                <div>
                                  <div className="flex justify-between mb-0.5">
                                    <span>E-commerce & Retail</span>
                                    <span>42%</span>
                                  </div>
                                  <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#7A2E9F]" style={{ width: "42%" }} />
                                  </div>
                                </div>
                                <div>
                                  <div className="flex justify-between mb-0.5">
                                    <span>SaaS & Technology</span>
                                    <span>35%</span>
                                  </div>
                                  <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#7A2E9F]" style={{ width: "35%" }} />
                                  </div>
                                </div>
                                <div>
                                  <div className="flex justify-between mb-0.5">
                                    <span>Agency & Advisory</span>
                                    <span>23%</span>
                                  </div>
                                  <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#7A2E9F]" style={{ width: "23%" }} />
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Age Cohort Split</span>
                              <div className="h-16 flex items-end justify-between space-x-1">
                                {[
                                  { age: "18-24", pct: 15 },
                                  { age: "25-34", pct: 48 },
                                  { age: "35-44", pct: 24 },
                                  { age: "45+", pct: 13 },
                                ].map((item, idx) => (
                                  <div key={idx} className="flex-1 flex flex-col items-center">
                                    <div className="w-full bg-[#7A2E9F]/10 rounded relative" style={{ height: `${item.pct * 1.1}px` }}>
                                      <div className="absolute inset-x-0 bottom-0 bg-[#7A2E9F] rounded" style={{ height: "100%" }} />
                                    </div>
                                    <span className="text-[7px] font-bold text-gray-400 mt-1">{item.age}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : tool.id === "ecommerce-analytics" ? (
                    <div className="bg-[#FAF9F6] border border-gray-200/80 rounded-3xl p-3 sm:p-5 shadow-2xl space-y-4 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="bg-white border border-gray-150 rounded-2xl shadow-lg overflow-hidden flex flex-col h-[650px]">
                        
                        <div className="bg-[#EFF1F5] px-4 py-2.5 flex items-center justify-between border-b border-gray-200">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                            <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                            <span className="text-[10px] font-mono font-extrabold text-gray-400 pl-4 uppercase tracking-wider">Predicta Sandbox</span>
                          </div>
                          
                          <div className="bg-white/80 border border-gray-200/70 rounded-lg px-4 py-0.5 w-1/2 max-w-sm flex items-center justify-between text-[10px] text-gray-500 font-mono">
                            <div className="flex items-center space-x-1.5 truncate">
                              <Lock className="w-3 h-3 text-emerald-500 shrink-0" />
                              <span className="text-gray-400 select-all font-semibold">predictaanalytics.io/app/ecommerce</span>
                            </div>
                            <RefreshCw className="w-3 h-3 text-gray-400 cursor-pointer hover:rotate-180 transition-all duration-500 shrink-0" />
                          </div>

                          <div className="flex items-center space-x-2 text-[9px] font-mono bg-emerald-50 text-emerald-600 font-bold px-2 py-0.5 rounded border border-emerald-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>150+ shopify live</span>
                          </div>
                        </div>

                        <div className="flex-1 flex overflow-hidden">
                          
                          <aside className="w-44 border-r border-gray-200 bg-white p-3 space-y-4 hidden sm:block shrink-0 flex-col justify-between">
                            <div className="space-y-4">
                              <div className="flex items-center space-x-2 px-2 pb-2 border-b border-gray-100">
                                <div className="w-5 h-5 rounded bg-brand-orange text-white flex items-center justify-center font-black text-[10px] leading-none">P</div>
                                <span className="text-[10px] font-black text-gray-800 tracking-wider uppercase font-display">Predicta Hub</span>
                              </div>

                              <nav className="space-y-1">
                                {[
                                  { id: "sales", label: "Sales Summary", icon: <TrendingUp className="w-3.5 h-3.5" /> },
                                  { id: "inventory", label: "Inventory", icon: <ShoppingBag className="w-3.5 h-3.5" /> },
                                  { id: "refunds", label: "Refund Analysis", icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
                                  { id: "customers", label: "Customer Behavior", icon: <Users className="w-3.5 h-3.5" /> },
                                  { id: "revenue", label: "Revenue Details", icon: <DollarSign className="w-3.5 h-3.5" /> },
                                  { id: "performance", label: "Store Performance", icon: <Activity className="w-3.5 h-3.5" /> },
                                  { id: "settings", label: "Settings", icon: <Settings className="w-3.5 h-3.5" /> },
                                ].map((item) => {
                                  const isActive = ecomTab === item.id;
                                  return (
                                    <button
                                      key={item.id}
                                      onClick={() => {
                                        setEcomTab(item.id as any);
                                        // Reset filters
                                        setSelectedMonth(null);
                                        setSelectedStat(null);
                                      }}
                                      className={`w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-lg text-[10px] font-bold tracking-tight text-left transition-all ${
                                        isActive 
                                          ? "bg-brand-orange text-white shadow-sm" 
                                          : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                                      }`}
                                    >
                                      {item.icon}
                                      <span>{item.label}</span>
                                    </button>
                                  );
                                })}
                              </nav>
                            </div>

                            <div className="pt-8 text-center bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                              <span className="block text-[7px] text-gray-400 font-mono font-bold uppercase">Database State</span>
                              <span className="text-[8px] text-emerald-600 font-bold uppercase mt-0.5 block">Audit Ready</span>
                            </div>
                          </aside>

                          <main className="flex-1 bg-[#F8F9FA] p-3 sm:p-5 overflow-y-auto space-y-4 text-left select-none">
                            
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                              <div>
                                <h4 className="text-sm font-black text-gray-800 capitalize flex items-center space-x-1.5">
                                  <span>{ecomTab === "sales" ? "Sales Summary" : `${ecomTab} Analytics`}</span>
                                  {selectedMonth && (
                                    <span className="bg-brand-orange/10 text-brand-orange text-[9px] font-bold px-1.5 py-0.5 rounded border border-brand-orange/10">
                                      Filtered: {selectedMonth}
                                    </span>
                                  )}
                                  {selectedStat && (
                                    <span className="bg-purple-100 text-purple-700 text-[9px] font-bold px-1.5 py-0.5 rounded">
                                      Stat Highlight: {selectedStat}
                                    </span>
                                  )}
                                </h4>
                                <p className="text-[9px] text-gray-400 font-medium font-mono mt-0.5">DTC BRAND HUB // ACTIVE PIPELINE</p>
                              </div>

                              <div className="flex items-center space-x-2">
                                <div className="relative">
                                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                                  <input 
                                    type="text" 
                                    placeholder="Search transactions..." 
                                    value={ecomSearch}
                                    onChange={(e) => setEcomSearch(e.target.value)}
                                    className="pl-7 pr-2.5 py-1 bg-white border border-gray-200 rounded-lg text-[10px] w-36 sm:w-44 focus:outline-none focus:ring-1 focus:ring-brand-orange font-medium"
                                  />
                                  {ecomSearch && (
                                    <button 
                                      onClick={() => setEcomSearch("")}
                                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-[9px] font-bold"
                                    >
                                      ×
                                    </button>
                                  )}
                                </div>
                                <div className="flex items-center space-x-1 text-[9px] bg-white border border-gray-200 px-2 py-1 rounded-lg text-gray-500 font-bold cursor-pointer hover:bg-gray-50">
                                  <Calendar className="w-3 h-3 text-gray-400" />
                                  <span>1 Jan - 30 Sep 2025</span>
                                  <ChevronDown className="w-2.5 h-2.5" />
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                              {[
                                { id: "orders", label: "Total Orders", value: "28", border: "border-gray-100", col: "text-gray-900" },
                                { id: "gross", label: "Gross Sales", value: "1.45k", border: "border-gray-100", col: "text-gray-900" },
                                { id: "net", label: "Net Sales", value: "1.40k", border: "border-gray-100", col: "text-gray-900" },
                                { id: "discount", label: "Total Discount", value: "-38.32", border: "border-rose-100 bg-rose-50/20", col: "text-rose-600" },
                                { id: "refund", label: "Total Refund", value: "-13.46", border: "border-rose-100 bg-rose-50/20", col: "text-rose-500" },
                                { id: "cost", label: "Total Cost", value: "595.03", border: "border-gray-100", col: "text-gray-900" },
                                { id: "profit", label: "Total Profit", value: "803.04", border: "border-emerald-100 bg-emerald-50/10", col: "text-emerald-600" },
                                { id: "margin", label: "Margin Percentage", value: "57.44%", border: "border-indigo-100 bg-indigo-50/10", col: "text-indigo-600" },
                              ].map((stat) => {
                                const isHighlighted = selectedStat === stat.id;
                                return (
                                  <div 
                                    key={stat.id}
                                    onClick={() => setSelectedStat(selectedStat === stat.id ? null : stat.id)}
                                    className={`bg-white rounded-xl p-2.5 border text-center transition-all cursor-pointer hover:shadow-md hover:scale-102 ${stat.border} ${
                                      isHighlighted ? "ring-2 ring-brand-orange border-brand-orange shadow-md scale-102" : "border-gray-150"
                                    }`}
                                  >
                                    <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-tight block truncate">{stat.label}</span>
                                    <span className={`text-sm font-black mt-1 block font-display ${stat.col}`}>{stat.value}</span>
                                  </div>
                                );
                              })}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              
                              {/*  Sales Trend */}
                              <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-sm space-y-3 relative">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Net Sales Trend</span>
                                    <h5 className="text-xs font-black text-gray-800">Monthly Performance</h5>
                                  </div>
                                  <div className="flex items-center space-x-1.5 text-[8px] font-mono text-gray-400">
                                    <span className="w-2 h-2 rounded-full bg-brand-orange inline-block" />
                                    <span>Regular</span>
                                    <span className="w-2 h-2 rounded-full bg-purple-600 inline-block ml-1" />
                                    <span>Peak Sales</span>
                                  </div>
                                </div>

                                <div className="h-32 relative">
                                  <svg viewBox="0 0 320 100" className="w-full h-full overflow-visible">
                                    <line x1="0" y1="20" x2="320" y2="20" stroke="#f1f5f9" strokeWidth="0.5" />
                                    <line x1="0" y1="50" x2="320" y2="50" stroke="#f1f5f9" strokeWidth="0.5" />
                                    <line x1="0" y1="80" x2="320" y2="80" stroke="#e2e8f0" strokeWidth="1" />

                                    {[
                                      { month: "Jan", val: 32, isPeak: false },
                                      { month: "Feb", val: 50, isPeak: false },
                                      { month: "Mar", val: 78, isPeak: true },
                                      { month: "Apr", val: 28, isPeak: false },
                                      { month: "May", val: 38, isPeak: false },
                                      { month: "Jun", val: 62, isPeak: false },
                                      { month: "Jul", val: 96, isPeak: true },
                                      { month: "Aug", val: 70, isPeak: false },
                                      { month: "Sep", val: 42, isPeak: false }
                                    ].map((b, idx) => {
                                      const barW = 16;
                                      const spacing = 32;
                                      const xPos = 16 + idx * spacing;
                                      const baseY = 80;
                                      const h = b.val * 0.7; // scaled
                                      const isHovered = selectedMonth === b.month;

                                      return (
                                        <g 
                                          key={idx} 
                                          className="cursor-pointer group"
                                          onClick={() => setSelectedMonth(selectedMonth === b.month ? null : b.month)}
                                        >
                                          <rect x={xPos - 4} y={10} width={barW + 8} height={70} fill="transparent" className="group-hover:fill-slate-50/50 rounded transition-colors" />
                                          
                                          <rect 
                                            x={xPos} 
                                            y={baseY - h} 
                                            width={barW} 
                                            height={h} 
                                            fill={isHovered ? "#EF5622" : b.isPeak ? "#7A2E9F" : "#F97316"} 
                                            rx="2"
                                            className="transition-all duration-300 group-hover:brightness-110" 
                                          />

                                          <text 
                                            x={xPos + barW/2} 
                                            y={baseY - h - 4} 
                                            textAnchor="middle" 
                                            className="text-[7px] font-mono font-extrabold fill-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
                                          >
                                            ${b.val * 15}
                                          </text>
                                        </g>
                                      );
                                    })}
                                  </svg>

                                  <div className="absolute bottom-1 left-0 right-0 flex justify-between px-3 text-[8px] font-bold text-gray-400 font-mono">
                                    <span>Jan</span>
                                    <span>Feb</span>
                                    <span>Mar</span>
                                    <span>Apr</span>
                                    <span>May</span>
                                    <span>Jun</span>
                                    <span>Jul</span>
                                    <span>Aug</span>
                                    <span>Sep</span>
                                  </div>
                                </div>
                                <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[7px] font-mono font-bold text-gray-400 opacity-0 hover:opacity-100 pointer-events-none transition-opacity bg-white px-2 py-0.5 rounded shadow-sm">
                                  Click any month to filter table
                                </span>
                              </div>

                              {/* Chart 2: Cost vs Profit  */}
                              <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-sm space-y-3">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest">Balance projection</span>
                                    <h5 className="text-xs font-black text-gray-800">Cost vs Net Profit</h5>
                                  </div>
                                  <div className="flex items-center space-x-3 text-[8px] font-bold">
                                    <span className="text-[#FFBD2E]">● Cost Trend</span>
                                    <span className="text-[#10B981]">● Profit Area</span>
                                  </div>
                                </div>

                                <div className="h-32 relative">
                                  <svg viewBox="0 0 320 100" className="w-full h-full overflow-visible">
                                    <defs>
                                      <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
                                        <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                                      </linearGradient>
                                    </defs>

                                    <line x1="0" y1="20" x2="320" y2="20" stroke="#f8fafc" strokeWidth="0.5" />
                                    <line x1="0" y1="50" x2="320" y2="50" stroke="#f1f5f9" strokeWidth="0.5" />
                                    <line x1="0" y1="80" x2="320" y2="80" stroke="#e2e8f0" strokeWidth="1" />

                                    <path 
                                      d="M 16 80 L 16 70 C 48 65, 80 40, 80 45 C 112 50, 144 75, 144 70 C 176 65, 208 45, 208 50 C 240 20, 272 35, 272 40 C 304 45, 304 80, 304 80 Z" 
                                      fill="url(#profitGrad)" 
                                    />

                                    {/* Profit Line (Green) */}
                                    <path 
                                      d="M 16 70 C 48 65, 80 45, 80 45 C 112 50, 144 75, 144 70 C 176 65, 208 50, 208 50 C 240 20, 272 40, 272 40" 
                                      fill="none" 
                                      stroke="#10B981" 
                                      strokeWidth="2.5" 
                                      strokeLinecap="round"
                                    />

                                    {/* Cost Line (Amber) */}
                                    <path 
                                      d="M 16 75 C 48 72, 80 60, 80 62 C 112 63, 144 68, 144 66 C 176 60, 208 55, 208 57 C 240 45, 272 50, 272 52" 
                                      fill="none" 
                                      stroke="#FFBD2E" 
                                      strokeWidth="2" 
                                      strokeDasharray="3 2"
                                      strokeLinecap="round"
                                    />

                                    <circle cx="208" cy="50" r="4" fill="#10B981" stroke="white" strokeWidth="1" className="animate-ping" />
                                    <circle cx="208" cy="50" r="3" fill="#10B981" stroke="white" strokeWidth="1" />
                                  </svg>

                                  <div className="absolute bottom-1 left-0 right-0 flex justify-between px-3 text-[8px] font-bold text-gray-400 font-mono">
                                    <span>Q1 Start</span>
                                    <span>Mid Year Spike</span>
                                    <span>Q3 Audit</span>
                                  </div>
                                </div>
                              </div>

                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              
                              <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-sm space-y-3 flex flex-col justify-between">
                                <div>
                                  <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-wide">Product Velocity</span>
                                  <h6 className="text-xs font-black text-gray-800">Top Selling Products</h6>
                                </div>

                                <div className="space-y-2.5 pt-1">
                                  {[
                                    { name: "Unisex Baby Romper - Smoke", sales: 120, pct: "95%", col: "bg-brand-orange" },
                                    { name: "Unisex Kids Shorts - Chocolate", sales: 90, pct: "80%", col: "bg-purple-600" },
                                    { name: "Kids Unisex Ribbed Pants", sales: 62, pct: "60%", col: "bg-[#FFBD2E]" },
                                    { name: "Kids Linen Pants - Cream", sales: 50, pct: "50%", col: "bg-[#1A1A1A]" }
                                  ].map((p, idx) => (
                                    <div key={idx} className="space-y-1">
                                      <div className="flex justify-between text-[9px] font-bold text-gray-700">
                                        <span className="truncate max-w-[120px]">{p.name}</span>
                                        <span className="font-mono">{p.sales} orders</span>
                                      </div>
                                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div className={`h-full ${p.col} rounded-full`} style={{ width: p.pct }} />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
                                <div>
                                  <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-wide">Regional footprint</span>
                                  <h6 className="text-xs font-black text-gray-800">Sales by Location</h6>
                                </div>

                                <div className="flex items-center justify-between gap-3 pt-2">
                                  <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                      <circle cx="50" cy="50" r="38" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                                      <circle cx="50" cy="50" r="38" fill="transparent" stroke="#F97316" strokeWidth="12" strokeDasharray="195 238" strokeDashoffset="0" />
                                      <circle cx="50" cy="50" r="38" fill="transparent" stroke="#7A2E9F" strokeWidth="12" strokeDasharray="43 238" strokeDashoffset="-195" />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                      <span className="text-[9px] font-extrabold text-gray-800 leading-none">$1,464.59</span>
                                      <span className="text-[7px] text-gray-400 font-bold tracking-tight mt-0.5">99.42%</span>
                                    </div>
                                  </div>

                                  <div className="flex-1 space-y-1.5 text-[9px] font-bold text-gray-500">
                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center space-x-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                                        <span>North America</span>
                                      </span>
                                      <span className="font-mono text-gray-800">82%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center space-x-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                                        <span>Europe & UK</span>
                                      </span>
                                      <span className="font-mono text-gray-800">18%</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
                                <div>
                                  <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-wide">Category split</span>
                                  <h6 className="text-xs font-black text-gray-800">Sales by Product Type</h6>
                                </div>

                                <div className="flex items-center justify-between gap-3 pt-2">
                                  <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                      <circle cx="50" cy="50" r="38" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                                      <circle cx="50" cy="50" r="38" fill="transparent" stroke="#7A2E9F" strokeWidth="12" strokeDasharray="166 238" strokeDashoffset="0" />
                                      <circle cx="50" cy="50" r="38" fill="transparent" stroke="#FFBD2E" strokeWidth="12" strokeDasharray="49 238" strokeDashoffset="-166" />
                                      <circle cx="50" cy="50" r="38" fill="transparent" stroke="#1A1A1A" strokeWidth="12" strokeDasharray="23 238" strokeDashoffset="-215" />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                      <span className="text-[9px] font-extrabold text-gray-800 leading-none">$1,340.06</span>
                                      <span className="text-[7px] text-gray-400 font-bold tracking-tight mt-0.5">90.45%</span>
                                    </div>
                                  </div>

                                  <div className="flex-1 space-y-1.5 text-[9px] font-bold text-gray-500">
                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center space-x-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                                        <span>Baby Apparel</span>
                                      </span>
                                      <span className="font-mono text-gray-800">70%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center space-x-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]" />
                                        <span>DTC Delivery</span>
                                      </span>
                                      <span className="font-mono text-gray-800">20%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="flex items-center space-x-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
                                        <span>Gift Cards</span>
                                      </span>
                                      <span className="font-mono text-gray-800">10%</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                            </div>

                            <div className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-sm">
                              <div className="px-4 py-3 bg-[#FAFAFC] border-b border-gray-100 flex items-center justify-between">
                                <span className="text-[10px] font-extrabold text-gray-800 uppercase tracking-wider">Recent Transactions Log</span>
                                <div className="flex items-center space-x-2 text-[8px] font-bold text-gray-400">
                                  <span>Showing {
                                    [
                                      { date: "1/17/2024", order: "1740", type: "product", saleType: "order", name: "Unisex Baby Romper - Smoke / Grey / 3-6M / Cotton", gross: 30.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 30.95, totalProfit: 19.76, month: "Jan" },
                                      { date: "1/17/2024", order: "1740", type: "product", saleType: "order", name: "Unisex Kids Shorts - Chocolate / Cocoa / 3-6M / Linen", gross: 24.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 24.95, totalProfit: 15.54, month: "Jan" },
                                      { date: "1/17/2024", order: "1740", type: "product", saleType: "order", name: "Kids Unisex Ribbed Pants - Caramel / Brown / 6-12M", gross: 24.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 24.95, totalProfit: 15.54, month: "Jan" },
                                      { date: "1/22/2024", order: "1741", type: "shipping", saleType: "order", name: "Kids Linen Pants - Cream / Cream / 3Y / 100% Cotton", gross: 14.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 14.95, totalProfit: 12.29, month: "Jan" },
                                      { date: "2/10/2024", order: "1742", type: "product", saleType: "order", name: "Cozy Knit Cardigan - Oatmeal / 12-18M / Merino", gross: 42.00, discount: -5.00, refund: 0.00, shipping: 5.00, totalSales: 42.00, totalProfit: 26.40, month: "Feb" },
                                      { date: "2/15/2024", order: "1743", type: "product", saleType: "order", name: "Organic Cotton Onesie - Sage / Newborn", gross: 19.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 19.95, totalProfit: 11.50, month: "Feb" },
                                      { date: "3/02/2024", order: "1744", type: "refund", saleType: "refund", name: "Kids Unisex Ribbed Pants - Caramel / Brown / 6-12M", gross: -24.95, discount: 0.00, refund: -24.95, shipping: 0.00, totalSales: -24.95, totalProfit: -15.54, month: "Mar" }
                                    ].filter(row => {
                                      const matchesSearch = row.name.toLowerCase().includes(ecomSearch.toLowerCase()) || row.order.includes(ecomSearch);
                                      const matchesMonth = !selectedMonth || row.month === selectedMonth;
                                      return matchesSearch && matchesMonth;
                                    }).length
                                  } records</span>
                                </div>
                              </div>

                              <div className="overflow-x-auto">
                                <table className="w-full text-left text-[9px] font-medium text-gray-600 border-collapse">
                                  <thead>
                                    <tr className="bg-gray-50 text-gray-400 font-extrabold uppercase border-b border-gray-150">
                                      <th className="px-3 py-2">Date</th>
                                      <th className="px-3 py-2">Order #</th>
                                      <th className="px-3 py-2">Type</th>
                                      <th className="px-3 py-2">Sale Type</th>
                                      <th className="px-3 py-2">Product Name</th>
                                      <th className="px-3 py-2 text-right">Gross Sales</th>
                                      <th className="px-3 py-2 text-right">Discounts</th>
                                      <th className="px-3 py-2 text-right">Refund</th>
                                      <th className="px-3 py-2 text-right">Shipping</th>
                                      <th className="px-3 py-2 text-right">Total Sales</th>
                                      <th className="px-3 py-2 text-right">Total Profit</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-gray-100 font-mono">
                                    {[
                                      { date: "1/17/2024", order: "1740", type: "product", saleType: "order", name: "Unisex Baby Romper - Smoke / Grey / 3-6M / Cotton", gross: 30.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 30.95, totalProfit: 19.76, month: "Jan" },
                                      { date: "1/17/2024", order: "1740", type: "product", saleType: "order", name: "Unisex Kids Shorts - Chocolate / Cocoa / 3-6M / Linen", gross: 24.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 24.95, totalProfit: 15.54, month: "Jan" },
                                      { date: "1/17/2024", order: "1740", type: "product", saleType: "order", name: "Kids Unisex Ribbed Pants - Caramel / Brown / 6-12M", gross: 24.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 24.95, totalProfit: 15.54, month: "Jan" },
                                      { date: "1/22/2024", order: "1741", type: "shipping", saleType: "order", name: "Kids Linen Pants - Cream / Cream / 3Y / 100% Cotton", gross: 14.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 14.95, totalProfit: 12.29, month: "Jan" },
                                      { date: "2/10/2024", order: "1742", type: "product", saleType: "order", name: "Cozy Knit Cardigan - Oatmeal / 12-18M / Merino", gross: 42.00, discount: -5.00, refund: 0.00, shipping: 5.00, totalSales: 42.00, totalProfit: 26.40, month: "Feb" },
                                      { date: "2/15/2024", order: "1743", type: "product", saleType: "order", name: "Organic Cotton Onesie - Sage / Newborn", gross: 19.95, discount: 0.00, refund: 0.00, shipping: 0.00, totalSales: 19.95, totalProfit: 11.50, month: "Feb" },
                                      { date: "3/02/2024", order: "1744", type: "refund", saleType: "refund", name: "Kids Unisex Ribbed Pants - Caramel / Brown / 6-12M", gross: -24.95, discount: 0.00, refund: -24.95, shipping: 0.00, totalSales: -24.95, totalProfit: -15.54, month: "Mar" }
                                    ]
                                      .filter((row) => {
                                        const matchesSearch = row.name.toLowerCase().includes(ecomSearch.toLowerCase()) || row.order.includes(ecomSearch);
                                        const matchesMonth = !selectedMonth || row.month === selectedMonth;
                                        return matchesSearch && matchesMonth;
                                      })
                                      .map((row, idx) => {
                                        const isRowSelected = selectedRow === idx;
                                        return (
                                          <tr 
                                            key={idx} 
                                            onClick={() => setSelectedRow(isRowSelected ? null : idx)}
                                            className={`hover:bg-slate-50 cursor-pointer transition-colors ${
                                              isRowSelected ? "bg-brand-orange/5 text-brand-orange" : ""
                                            }`}
                                          >
                                            <td className="px-3 py-2.5">{row.date}</td>
                                            <td className="px-3 py-2.5 font-bold text-gray-900">{row.order}</td>
                                            <td className="px-3 py-2.5">
                                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                                                row.type === "product" 
                                                  ? "bg-gray-100 text-gray-800" 
                                                  : row.type === "shipping" 
                                                  ? "bg-amber-100 text-amber-800" 
                                                  : "bg-rose-100 text-rose-800"
                                              }`}>
                                                {row.type}
                                              </span>
                                            </td>
                                            <td className="px-3 py-2.5 text-gray-400 font-bold">{row.saleType}</td>
                                            <td className="px-3 py-2.5 font-sans font-bold text-gray-800 max-w-[150px] truncate">{row.name}</td>
                                            <td className="px-3 py-2.5 text-right font-bold">${row.gross.toFixed(2)}</td>
                                            <td className="px-3 py-2.5 text-right font-bold text-rose-500">${row.discount.toFixed(2)}</td>
                                            <td className="px-3 py-2.5 text-right font-bold text-rose-500">${row.refund.toFixed(2)}</td>
                                            <td className="px-3 py-2.5 text-right font-bold">${row.shipping.toFixed(2)}</td>
                                            <td className="px-3 py-2.5 text-right font-black text-gray-950">${row.totalSales.toFixed(2)}</td>
                                            <td className="px-3 py-2.5 text-right font-black text-emerald-600">${row.totalProfit.toFixed(2)}</td>
                                          </tr>
                                        );
                                      })}
                                  </tbody>
                                </table>
                              </div>
                            </div>

                          </main>

                        </div>

                      </div>

                    </div>
                  ) : (
                    <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                      <img 
                        src={financialIllustration} 
                        alt="Financial Analytics Tool Illustration" 
                        className="w-full h-auto rounded-2xl object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
