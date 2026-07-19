import { useState, useEffect } from "react";
import { MessageSquare, X, ChevronRight, CornerDownRight, ArrowRight, HelpCircle, HeartHandshake, PhoneCall } from "lucide-react";
import { FAQ_DATA } from "../data";
import { PageFaqMap } from "../types";

interface ChatbotWidgetProps {
  currentPage: string;
  activeSubProduct?: string;
  activeSubService?: string;
  activeSubConsulting?: string;
}

export default function ChatbotWidget({
  currentPage,
  activeSubProduct,
  activeSubService,
  activeSubConsulting,
}: ChatbotWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<keyof PageFaqMap>("general");
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentPage === "pricing") {
      setActiveTab("pricing");
    } else if (currentPage === "services") {
      setActiveTab("services");
    } else if (currentPage === "consulting") {
      setActiveTab("consulting");
    } else if (currentPage === "products") {
      if (activeSubProduct === "digital-marketing") {
        setActiveTab("marketing");
      } else if (activeSubProduct === "ecommerce") {
        setActiveTab("ecommerce");
      } else if (activeSubProduct === "finance") {
        setActiveTab("finance");
      } else if (activeSubProduct === "seo-reporting") {
        setActiveTab("seo");
      } else if (activeSubProduct === "ppc") {
        setActiveTab("ppc");
      } else if (activeSubProduct === "social") {
        setActiveTab("social");
      } else if (activeSubProduct === "white-label") {
        setActiveTab("whitelabel");
      } else {
        setActiveTab("general");
      }
    } else {
      setActiveTab("general");
    }
    setSelectedQuestionId(null);
  }, [currentPage, activeSubProduct, activeSubService, activeSubConsulting]);

  const categories: { label: string; value: keyof PageFaqMap }[] = [
    { label: "General", value: "general" },
    { label: "Marketing Ads", value: "marketing" },
    { label: "E-Commerce", value: "ecommerce" },
    { label: "Finance Ledgers", value: "finance" },
    { label: "Pricing", value: "pricing" },
    { label: "BI Consulting", value: "consulting" },
    { label: "SEO Search", value: "seo" },
    { label: "PPC Ads", value: "ppc" },
    { label: "Social Analytics", value: "social" },
    { label: "White Label", value: "whitelabel" },
    { label: "Support & Services", value: "services" },
  ];

  const currentQuestions = FAQ_DATA[activeTab];
  const activeAnswer = currentQuestions.find((q) => q.id === selectedQuestionId);

  const handleTabChange = (value: keyof PageFaqMap) => {
    setActiveTab(value);
    setSelectedQuestionId(null);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {showNotification && !isOpen && (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 mb-3 max-w-xs animate-in slide-in-from-bottom-2 fade-in duration-300 relative">
          <button
            onClick={() => setShowNotification(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-start space-x-3 pr-4">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-orange mt-1.5 shrink-0 animate-ping" />
            <div>
              <p className="text-xs font-bold text-gray-800">Need immediate answers?</p>
              <p className="text-[11px] text-gray-500 mt-0.5 font-medium leading-relaxed">
                Click here to browse Predicta's dynamic page-aware knowledge base.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating Chat Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowNotification(false);
        }}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white cursor-pointer shadow-xl shadow-brand-orange/20 transition-all transform hover:scale-105 active:scale-95 ${
          isOpen ? "bg-brand-black rotate-90" : "bg-brand-orange hover:bg-brand-orange/90"
        }`}
        aria-label="Toggle Help Desk"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="absolute bottom-18 right-0 w-[350px] sm:w-[400px] h-[520px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          <div className="bg-brand-black text-white p-5 flex items-center justify-between border-b border-white/5 shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-brand-orange rounded-xl flex items-center justify-center font-bold text-sm text-white">
                P
              </div>
              <div>
                <h3 className="font-display font-bold text-sm leading-none">Predicta Assistant</h3>
                <span className="text-[9px] font-mono font-semibold text-emerald-400 uppercase tracking-widest mt-1 inline-block">
                  ● Systems Online
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-brand-gray/50 px-3 py-2.5 border-b border-gray-100 flex items-center space-x-1.5 overflow-x-auto scrollbar-none shrink-0">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleTabChange(cat.value)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap cursor-pointer transition-all ${
                  activeTab === cat.value
                    ? "bg-brand-orange text-white shadow-xs"
                    : "bg-white text-gray-500 border border-gray-100 hover:text-gray-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            
            <div className="flex items-start space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-brand-orange flex items-center justify-center text-[11px] font-bold text-white mt-0.5 shrink-0">
                P
              </div>
              <div className="bg-slate-100 text-gray-800 rounded-2xl rounded-tl-none p-3.5 text-xs max-w-[85%] leading-relaxed font-semibold">
                Hello there! I am the Predicta Interactive assistant. Select a business topic from the tags above to resolve integration schemas, margins, or compliance terms.
              </div>
            </div>

            {selectedQuestionId ? (
              <div className="space-y-4 animate-in slide-in-from-right-3 duration-200">
                
                <div className="flex items-start justify-end space-x-2.5">
                  <div className="bg-brand-orange text-white rounded-2xl rounded-tr-none p-3.5 text-xs max-w-[85%] leading-relaxed font-bold">
                    {activeAnswer?.question}
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <div className="w-7 h-7 rounded-lg bg-brand-orange flex items-center justify-center text-[11px] font-bold text-white mt-0.5 shrink-0">
                    P
                  </div>
                  <div className="space-y-3 max-w-[85%]">
                    <div className="bg-slate-100 text-gray-800 rounded-2xl rounded-tl-none p-4 text-xs leading-relaxed font-medium">
                      {activeAnswer?.answer}
                    </div>
                    <button
                      onClick={() => setSelectedQuestionId(null)}
                      className="text-[11px] font-bold text-brand-orange hover:underline inline-flex items-center space-x-1 cursor-pointer pl-1"
                    >
                      <span>← Back to all questions</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="space-y-3 animate-in slide-in-from-left-3 duration-200">
                <p className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider pl-1.5">
                  Knowledge Base: {categories.find(c => c.value === activeTab)?.label}
                </p>
                <div className="space-y-2">
                  {currentQuestions.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => setSelectedQuestionId(q.id)}
                      className="w-full text-left bg-white hover:bg-slate-50 border border-gray-100 hover:border-brand-orange/40 rounded-xl p-3.5 text-xs font-bold text-gray-700 flex items-center justify-between space-x-2.5 cursor-pointer transition-all shadow-xs"
                    >
                      <span className="leading-snug pr-2">{q.question}</span>
                      <ChevronRight className="w-4 h-4 text-brand-orange shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          <div className="bg-gray-50 p-4 border-t border-gray-100 text-center shrink-0 space-y-2">
            <div className="flex items-center justify-center space-x-1 text-[11px] text-gray-500 font-semibold">
              <HeartHandshake className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>Still need custom enterprise pricing?</span>
            </div>
            <a
              href="#demo"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center space-x-1 text-xs font-bold text-brand-orange hover:underline"
            >
              <span>Connect with a systems lead</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      )}

    </div>
  );
}
