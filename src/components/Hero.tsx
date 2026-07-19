import { useState } from "react";
import { HERO_COPY } from "../data";
import { 
  TrendingUp, 
  ArrowUpRight, 
  ChevronDown, 
  Calendar, 
  SlidersHorizontal, 
  Search, 
  Menu, 
  ArrowUp, 
  ArrowDown,
  LayoutDashboard,
  Facebook,
  Instagram,
  Linkedin,
  FileText,
  MousePointerClick,
  Share2,
  BarChart3,
  Users,
  Eye,
  Layers,
  Heart,
  MessageSquare
} from "lucide-react";

export default function Hero({ onOpenDemo }: { onOpenDemo: () => void }) {
  const [activeTab, setActiveTab] = useState<"summary" | "facebook" | "instagram" | "linkedin" | "content">("summary");

  return (
    <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden bg-gradient-to-b from-brand-gray/40 via-white to-white">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          <span className="text-brand-orange font-bold tracking-[0.2em] text-xs uppercase mb-2 block">
            {HERO_COPY.eyebrow}
          </span>

          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[#1A1A1A]">
            Predict, Analyze, and <br />
            <span className="text-brand-yellow">Scale</span> Your Performance
          </h1>

          <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-medium">
            {HERO_COPY.subtext}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto bg-[#1A1A1A] text-white px-8 py-4 rounded font-bold text-sm hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-lg shadow-black/10"
            >
              Request a Free Demo
            </button>
            <a
              href="#integrations"
              className="w-full sm:w-auto text-center brand-button px-8 py-4 rounded font-bold text-sm active:scale-95 transition-all flex items-center justify-center space-x-1"
            >
              <span>Explore 150+ Integrations</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>

        <div id="dashboard-showcase" className="mt-16 bg-[#FAFAFC] rounded-2xl shadow-2xl border border-gray-200/80 overflow-hidden text-[#1A1A1A] flex flex-col">
          
          <div className="bg-white border-b border-gray-150 px-6 py-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="flex items-end space-x-1 h-6">
                  <span className="w-1.5 h-3 bg-gray-900 rounded-sm" />
                  <span className="w-1.5 h-5 bg-[#D97706] rounded-sm" />
                  <span className="w-1.5 h-6 bg-gray-900 rounded-sm" />
                  <span className="w-1.5 h-4 bg-[#F59E0B] rounded-sm" />
                  <span className="w-1.5 h-2.5 bg-gray-400 rounded-sm" />
                </div>
                <span className="font-display font-black text-lg tracking-tight text-gray-900">predicta</span>
              </div>

              <div className="flex items-center space-x-3">
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <Menu className="w-5 h-5" />
                </button>
                <div className="relative w-64 hidden sm:block">
                  <Search className="w-4 h-4 text-gray-300 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Search..." 
                    className="w-full pl-9 pr-4 py-1.5 bg-[#F4F4F6] border-none rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-400"
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=facearea&facepad=2&w=80&h=80&q=80" 
                alt="Simone M" 
                className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-100"
              />
              <div className="text-left hidden sm:block">
                <span className="block text-xs font-bold text-gray-800 leading-tight">Simone M</span>
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Admin</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </div>
          </div>

          <div className="flex flex-1 flex-col md:flex-row min-h-[640px]">
            
            <div className="w-full md:w-64 bg-white border-r border-gray-150 p-4 flex flex-col justify-between shrink-0">
              <div className="space-y-6">
                <div>
                  <span className="block text-[9px] font-extrabold text-gray-400 uppercase tracking-widest px-3 mb-3">WORKSPACE</span>
                  <nav className="space-y-1">
                    {[
                      { id: "summary", label: "Summary Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
                      { id: "facebook", label: "Facebook Analytics", icon: <Facebook className="w-4 h-4 text-[#3b5998]" /> },
                      { id: "instagram", label: "Instagram Analytics", icon: <Instagram className="w-4 h-4 text-[#ee2a7b]" /> },
                      { id: "linkedin", label: "Linkedin Analytics", icon: <Linkedin className="w-4 h-4 text-[#0077b5]" /> },
                      { id: "content", label: "Content Analytics", icon: <FileText className="w-4 h-4 text-brand-orange" /> },
                    ].map((item) => {
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActiveTab(item.id as any)}
                          className={`w-full flex items-center space-x-3 px-3 py-2.5 text-xs font-bold rounded-lg transition-all text-left cursor-pointer ${
                            isActive
                              ? "bg-[#7A2E9F]/5 text-[#7A2E9F]"
                              : "text-gray-500 hover:bg-gray-50/50 hover:text-gray-900"
                          }`}
                        >
                          {item.icon}
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              <div className="hidden md:block pt-4 border-t border-gray-100 text-[10px] text-gray-400 font-semibold">
                <span className="block font-bold text-gray-400 uppercase tracking-wider mb-2">LIVE PIPELINE</span>
                <div className="flex items-center space-x-1.5 bg-emerald-50 text-emerald-600 border border-emerald-100 p-2 rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="font-mono text-[9px]">REALTIME_SYNC_OK</span>
                </div>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6">
              
              {activeTab === "summary" && (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-black text-gray-900 font-display tracking-tight">Summary Dashboard</h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="bg-white border border-gray-200 px-3 py-2 rounded-lg flex items-center space-x-2 shadow-xs text-xs font-bold text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>11/04/2025 - 11/04/2025</span>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                      </div>

                      <button className="bg-white border border-gray-200 p-2 rounded-lg shadow-xs hover:bg-gray-50 transition-colors">
                        <SlidersHorizontal className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Connected Accounts</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      
                      {/* Facebook Card */}
                      <div className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-4xl font-black text-gray-900 tracking-tight font-display">525</span>
                            <span className="block text-[10px] font-bold text-gray-400 mt-0.5">Total Followers</span>
                          </div>
                          <div className="w-10 h-10 rounded-xl bg-[#3b5998] flex items-center justify-center text-white shadow-xs">
                            <Facebook className="w-5 h-5 fill-current" />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-1 pt-4 border-t border-gray-100 text-[10px] font-bold text-gray-500">
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">Reach</span>
                            <span className="block font-mono text-gray-800 mt-0.5">4507</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">Profile Visits</span>
                            <span className="block font-mono text-gray-800 mt-0.5">658</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">New Followers</span>
                            <span className="block font-mono text-emerald-600 mt-0.5">36</span>
                          </div>
                        </div>
                      </div>

                      {/* Instagram Card */}
                      <div className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-4xl font-black text-gray-900 tracking-tight font-display">6045</span>
                            <span className="block text-[10px] font-bold text-gray-400 mt-0.5">Total Followers</span>
                          </div>
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-white shadow-xs">
                            <Instagram className="w-5 h-5" />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-1 pt-4 border-t border-gray-100 text-[10px] font-bold text-gray-500">
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">Reach</span>
                            <span className="block font-mono text-gray-800 mt-0.5">430</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">Profile Visits</span>
                            <span className="block font-mono text-gray-800 mt-0.5">652</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">New Followers</span>
                            <span className="block font-mono text-emerald-600 mt-0.5">28</span>
                          </div>
                        </div>
                      </div>

                      {/* LinkedIn Card */}
                      <div className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-xs flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-4xl font-black text-gray-900 tracking-tight font-display">2653</span>
                            <span className="block text-[10px] font-bold text-gray-400 mt-0.5">Total Followers</span>
                          </div>
                          <div className="w-10 h-10 rounded-xl bg-[#0077b5] flex items-center justify-center text-white shadow-xs">
                            <Linkedin className="w-5 h-5 fill-current" />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-1 pt-4 border-t border-gray-100 text-[10px] font-bold text-gray-500">
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">Reach</span>
                            <span className="block font-mono text-gray-800 mt-0.5">156</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">Profile Visits</span>
                            <span className="block font-mono text-gray-800 mt-0.5">560</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-gray-400 font-extrabold uppercase tracking-wider">New Followers</span>
                            <span className="block font-mono text-emerald-600 mt-0.5">32</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-800">Engagement</span>
                        <div className="bg-gray-50 border border-gray-200 px-2 py-1 rounded text-[10px] font-bold text-gray-500 flex items-center space-x-1">
                          <span>6 Months</span>
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-[10px] font-bold text-gray-500">
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E07A5F]" />
                          <span>Facebook</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                          <span>Instagram</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#4A2E80]" />
                          <span>LinkedIn</span>
                        </div>
                      </div>

                      <div className="h-44 relative">
                        <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                          <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="75" x2="500" y2="75" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="120" x2="500" y2="120" stroke="#f1f5f9" strokeWidth="1" />

                          {/* Facebook Line (Orange/Amber) */}
                          <path
                            d="M 30,120 C 110,110 190,95 270,75 C 340,60 410,40 470,35"
                            fill="none"
                            stroke="#E07A5F"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                          {/* Instagram Line (Peach) */}
                          <path
                            d="M 30,105 C 110,100 190,85 270,80 C 340,75 410,65 470,55"
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                          {/* LinkedIn Line (Purple) */}
                          <path
                            d="M 30,85 C 110,95 190,105 270,95 C 340,85 410,60 470,85"
                            fill="none"
                            stroke="#4A2E80"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />

                          <circle cx="470" cy="35" r="4" fill="#E07A5F" />
                          <circle cx="470" cy="55" r="4" fill="#F59E0B" />
                          <circle cx="470" cy="85" r="4" fill="#4A2E80" />
                        </svg>

                        <div className="absolute -bottom-2 left-0 right-0 flex justify-between px-6 text-[10px] font-bold text-gray-400 font-mono">
                          <span>Mar</span>
                          <span>Apr</span>
                          <span>May</span>
                          <span>June</span>
                          <span>July</span>
                          <span>Aug</span>
                          <span>Sept</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-800">Audience Growth</span>
                        <div className="bg-gray-50 border border-gray-200 px-2 py-1 rounded text-[10px] font-bold text-gray-500 flex items-center space-x-1">
                          <span>7 Days</span>
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-[10px] font-bold text-gray-500">
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E07A5F]" />
                          <span>Facebook</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                          <span>Instagram</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#4A2E80]" />
                          <span>LinkedIn</span>
                        </div>
                      </div>

                      <div className="h-44 relative">
                        <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                          <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="75" x2="500" y2="75" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="120" x2="500" y2="120" stroke="#f1f5f9" strokeWidth="1" />

                          {[
                            { fb: 28, ig: 45, li: 15 },
                            { fb: 38, ig: 58, li: 18 },
                            { fb: 52, ig: 78, li: 58 },
                            { fb: 24, ig: 36, li: 52 },
                            { fb: 12, ig: 22, li: 8 },
                            { fb: 110, ig: 38, li: 18 },
                            { fb: 72, ig: 16, li: 82 },
                          ].map((item, idx) => {
                            const spacing = 62;
                            const xGroup = 35 + idx * spacing;
                            const barW = 6;

                            return (
                              <g key={idx}>
                                {/* Facebook bar */}
                                <rect 
                                  x={xGroup} 
                                  y={120 - item.fb * 0.8} 
                                  width={barW} 
                                  height={item.fb * 0.8} 
                                  fill="#E07A5F" 
                                  rx="1"
                                />
                                {/* Instagram bar */}
                                <rect 
                                  x={xGroup + barW + 2} 
                                  y={120 - item.ig * 0.8} 
                                  width={barW} 
                                  height={item.ig * 0.8} 
                                  fill="#F59E0B" 
                                  rx="1"
                                />
                                {/* LinkedIn bar */}
                                <rect 
                                  x={xGroup + (barW + 2) * 2} 
                                  y={120 - item.li * 0.8} 
                                  width={barW} 
                                  height={item.li * 0.8} 
                                  fill="#4A2E80" 
                                  rx="1"
                                />
                              </g>
                            );
                          })}
                        </svg>

                        <div className="absolute -bottom-2 left-0 right-0 flex justify-between px-4 text-[9px] font-bold text-gray-400 font-mono">
                          <span>21 Mar</span>
                          <span>22 Mar</span>
                          <span>23 Mar</span>
                          <span>24 Mar</span>
                          <span>25 Mar</span>
                          <span>26 Mar</span>
                          <span>27 Mar</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    <div className="lg:col-span-5 bg-white rounded-xl p-5 border border-gray-200 shadow-xs space-y-5">
                      <div>
                        <span className="block text-xs font-bold text-gray-800">Social Media Audience</span>
                      </div>

                      <div className="space-y-1">
                        <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Audience</span>
                        <div className="flex items-center space-x-2.5">
                          <span className="text-3xl font-black text-gray-900 font-display tracking-tight leading-none">18,521</span>
                          <span className="inline-flex items-center space-x-0.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-mono">
                            <span>↗</span>
                            <span>8.5%</span>
                          </span>
                        </div>
                      </div>

                      <div className="h-2 w-full rounded-full bg-gray-100 flex overflow-hidden">
                        <div className="h-full bg-[#E07A5F]" style={{ width: "76%" }} />
                        <div className="h-full bg-[#F59E0B]" style={{ width: "6%" }} />
                        <div className="h-full bg-[#4A2E80]" style={{ width: "18%" }} />
                      </div>

                      <div className="flex items-center space-x-3 text-[9px] font-bold text-gray-500">
                        <span className="text-[#E07A5F]">● Facebook</span>
                        <span className="text-[#F59E0B]">● Instagram</span>
                        <span className="text-[#4A2E80]">● LinkedIn</span>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t border-gray-100">
                        
                        <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                          <div className="flex items-center space-x-2">
                            <div className="w-5 h-5 rounded bg-[#3b5998]/10 text-[#3b5998] flex items-center justify-center shrink-0">
                              <Facebook className="w-3 h-3 fill-current" />
                            </div>
                            <span>Facebook</span>
                          </div>
                          <div className="flex items-center space-x-3 font-mono">
                            <span className="text-gray-900">14,231</span>
                            <span className="text-emerald-600">↑ 72.08%</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                          <div className="flex items-center space-x-2">
                            <div className="w-5 h-5 rounded bg-[#0077b5]/10 text-[#0077b5] flex items-center justify-center shrink-0">
                              <Linkedin className="w-3 h-3 fill-current" />
                            </div>
                            <span>LinkedIn</span>
                          </div>
                          <div className="flex items-center space-x-3 font-mono">
                            <span className="text-gray-900">3,207</span>
                            <span className="text-rose-500">↓ 2.13%</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                          <div className="flex items-center space-x-2">
                            <div className="w-5 h-5 rounded bg-[#ee2a7b]/10 text-[#ee2a7b] flex items-center justify-center shrink-0">
                              <Instagram className="w-3 h-3" />
                            </div>
                            <span>Instagram</span>
                          </div>
                          <div className="flex items-center space-x-3 font-mono">
                            <span className="text-gray-900">1,084</span>
                            <span className="text-emerald-600">↑ 20.08%</span>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="lg:col-span-7 bg-white rounded-xl p-5 border border-gray-200 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-800">Impression Trends</span>
                        <div className="bg-gray-50 border border-gray-200 px-2 py-1 rounded text-[10px] font-bold text-gray-500 flex items-center space-x-1">
                          <span>6 Months</span>
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      </div>

                      <div className="h-48 relative">
                        <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                          <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="75" x2="500" y2="75" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="120" x2="500" y2="120" stroke="#f1f5f9" strokeWidth="1" />

                          <path
                            d="M 30,110 C 110,85 190,92 270,72 C 345,62 410,32 470,25"
                            fill="none"
                            stroke="#E07A5F"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          {/* Instagram Line (Peach) */}
                          <path
                            d="M 30,95 C 110,115 190,82 270,78 C 345,82 410,48 470,42"
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          {/* LinkedIn Line (Purple) */}
                          <path
                            d="M 30,125 C 110,120 190,105 270,110 C 345,102 410,95 470,92"
                            fill="none"
                            stroke="#4A2E80"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />

                          {[30, 110, 190, 270, 350, 410, 470].map((cx, i) => {
                            return (
                              <g key={i}>
                                <circle cx={cx} cy={80 - i * 5} r="3" fill="#E07A5F" />
                                <circle cx={cx} cy={95 - i * 3} r="3" fill="#F59E0B" />
                                <circle cx={cx} cy={115 - i * 2} r="3" fill="#4A2E80" />
                              </g>
                            );
                          })}
                        </svg>

                        <div className="absolute -bottom-2 left-0 right-0 flex justify-between px-6 text-[10px] font-bold text-gray-400 font-mono">
                          <span>Jan</span>
                          <span>Feb</span>
                          <span>Mar</span>
                          <span>Apr</span>
                          <span>May</span>
                          <span>Jun</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-center space-x-6 pt-3 mt-4 border-t border-gray-50 text-[10px] font-bold text-gray-500">
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E07A5F]" />
                          <span>Facebook</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                          <span>Instagram</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#4A2E80]" />
                          <span>LinkedIn</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </>
              )}

              {activeTab === "facebook" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded uppercase tracking-wider">
                        PLATFORM // META FACEBOOK
                      </span>
                      <h2 className="text-2xl font-black text-gray-900 font-display tracking-tight mt-1">Facebook Performance Hub</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Page Likes</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">14,231</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 12.5% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Post Impressions</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">245.8K</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 8.4% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Link Clicks</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">18,452</span>
                      <span className="text-[10px] font-bold text-rose-500 mt-1 block">↓ 2.1% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Avg. Engagement</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">4.82%</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 0.45% this month</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-xs">
                    <h3 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider mb-4">Top Performing Facebook Posts</h3>
                    <div className="space-y-3">
                      {[
                        { title: "Predicta launches V2 checkout intelligence engines globally!", reach: "45,210", clicks: "4,821", likes: "1,205" },
                        { title: "10 core metrics for SaaS scaling strategy in 2025", reach: "32,105", clicks: "2,842", likes: "982" },
                        { title: "How cohort synchronization cuts ledger discrepancies", reach: "24,500", clicks: "1,520", likes: "654" },
                      ].map((post, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-gray-50/50 hover:bg-gray-50 border border-gray-100 rounded-lg transition-colors gap-3">
                          <span className="text-xs font-bold text-gray-700 max-w-sm truncate">{post.title}</span>
                          <div className="flex items-center gap-6 text-[10px] font-bold text-gray-500 font-mono">
                            <span>Reach: <b className="text-gray-900">{post.reach}</b></span>
                            <span>Clicks: <b className="text-gray-900">{post.clicks}</b></span>
                            <span>Likes: <b className="text-brand-orange">{post.likes}</b></span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/*  Instagram  Analytics View */}
              {activeTab === "instagram" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-pink-600 bg-pink-50 border border-pink-100 px-2.5 py-1 rounded uppercase tracking-wider">
                        PLATFORM // META INSTAGRAM
                      </span>
                      <h2 className="text-2xl font-black text-gray-900 font-display tracking-tight mt-1">Instagram Media Hub</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Story Views</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">42.1K</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 18.2% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Reels Plays</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">185.3K</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 24.5% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Profile Actions</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">3,105</span>
                      <span className="text-[10px] font-bold text-rose-500 mt-1 block">↓ 1.8% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Engagement Rate</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">6.45%</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 0.82% this month</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-xs">
                    <h3 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider mb-4">Latest Media Post Statistics</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80", likes: "2,341", comments: "154", saves: "84" },
                        { img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80", likes: "1,854", comments: "98", saves: "42" },
                        { img: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=300&q=80", likes: "1,205", comments: "72", saves: "31" },
                      ].map((item, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-100 rounded-lg overflow-hidden flex flex-col justify-between">
                          <img src={item.img} alt="Post content" className="w-full h-32 object-cover" />
                          <div className="p-3 grid grid-cols-3 gap-1 text-center text-[10px] font-bold text-gray-600 font-mono">
                            <div>
                              <span className="block text-gray-400">Likes</span>
                              <span className="text-gray-900">{item.likes}</span>
                            </div>
                            <div>
                              <span className="block text-gray-400">Comments</span>
                              <span className="text-gray-900">{item.comments}</span>
                            </div>
                            <div>
                              <span className="block text-gray-400">Saves</span>
                              <span className="text-brand-orange">{item.saves}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/*  LinkedIn  Analytics View */}
              {activeTab === "linkedin" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#0077b5] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded uppercase tracking-wider">
                        PLATFORM // LINKEDIN CORPORATE
                      </span>
                      <h2 className="text-2xl font-black text-gray-900 font-display tracking-tight mt-1">LinkedIn Professional Growth</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Followers</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">3,207</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 4.8% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Page Views</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">12,654</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 14.2% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Post Impressions</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">94,520</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 18.5% this month</span>
                    </div>
                    <div className="bg-white p-5 border border-gray-200/80 rounded-xl shadow-xs">
                      <span className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Click Rate</span>
                      <span className="block text-2xl font-black text-gray-900 mt-2 font-mono">3.42%</span>
                      <span className="text-[10px] font-bold text-emerald-600 mt-1 block">↑ 0.35% this month</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-xs">
                    <h3 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider mb-4">Professional Demographics (by Industry)</h3>
                    <div className="space-y-3 text-xs font-bold text-gray-700">
                      <div>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span>Software & Information Technology</span>
                          <span className="font-mono">42.8%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#0077b5] rounded-full" style={{ width: "42.8%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span>Financial Services & Banking</span>
                          <span className="font-mono">24.5%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#0077b5] rounded-full" style={{ width: "24.5%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span>Marketing & Advertising Agencies</span>
                          <span className="font-mono">18.4%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#0077b5] rounded-full" style={{ width: "18.4%" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/*  Content  Analytics View */}
              {activeTab === "content" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-brand-orange bg-brand-orange/5 border border-brand-orange/10 px-2.5 py-1 rounded uppercase tracking-wider">
                        PLATFORM // TOTAL CONTENT ENGINE
                      </span>
                      <h2 className="text-2xl font-black text-gray-900 font-display tracking-tight mt-1">Cross-Channel Content Strategy</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Distribution pie  */}
                    <div className="lg:col-span-5 bg-white rounded-xl p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
                      <span className="text-xs font-bold text-gray-800">Content Distribution</span>
                      
                      <div className="relative h-40 flex items-center justify-center">
                        <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
                          <circle cx="60" cy="60" r="42" fill="transparent" stroke="#f3f4f6" strokeWidth="12" />
                          <circle cx="60" cy="60" r="42" fill="transparent" stroke="#E07A5F" strokeWidth="12" strokeDasharray="146 263.89" strokeDashoffset="0" />
                          <circle cx="60" cy="60" r="42" fill="transparent" stroke="#7C3AED" strokeWidth="12" strokeDasharray="95 263.89" strokeDashoffset="-146" />
                          <circle cx="60" cy="60" r="42" fill="transparent" stroke="#FED7AA" strokeWidth="12" strokeDasharray="22 263.89" strokeDashoffset="-241" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-xl font-black text-gray-900 font-display">120+</span>
                          <span className="text-[8px] text-gray-400 font-bold uppercase font-mono">Posts Published</span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-[10px] font-bold text-gray-500 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <span className="text-[#E07A5F]">● Single Images</span>
                          <span className="font-mono text-gray-700">55.4%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#7C3AED]">● Carousel Albums</span>
                          <span className="font-mono text-gray-700">36.2%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#FED7AA]">● Video / Reels</span>
                          <span className="font-mono text-gray-700">8.4%</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 bg-white rounded-xl p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
                      <span className="text-xs font-bold text-gray-800">Average Engagement by Content Type</span>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-[10px] mb-1 font-bold">
                            <span>Carousel Albums</span>
                            <span className="font-mono">8.54% ER</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-orange rounded-full" style={{ width: "85%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] mb-1 font-bold">
                            <span>Video & Reels</span>
                            <span className="font-mono">6.82% ER</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-orange rounded-full" style={{ width: "68%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] mb-1 font-bold">
                            <span>Single Images</span>
                            <span className="font-mono">3.41% ER</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-orange rounded-full" style={{ width: "34%" }} />
                          </div>
                        </div>
                      </div>
                      <div className="text-[10px] font-bold text-gray-400 font-mono mt-4">
                        * Based on blending metrics over the last 90 publication days
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
