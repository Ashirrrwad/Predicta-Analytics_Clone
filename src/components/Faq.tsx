import { useState } from "react";
import { FAQ_DATA } from "../data";
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from "lucide-react";
import { PageFaqMap } from "../types";

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState<keyof PageFaqMap>("general");
  const [openId, setOpenId] = useState<string | null>("gen-guarantee");

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const categories: { label: string; value: keyof PageFaqMap }[] = [
    { label: "General", value: "general" },
    { label: "Digital Marketing", value: "marketing" },
    { label: "E-Commerce", value: "ecommerce" },
    { label: "Financial Margins", value: "finance" },
    { label: "Pricing Structure", value: "pricing" },
    { label: "BI Consulting", value: "consulting" },
  ];

  const currentQuestions = FAQ_DATA[activeCategory];

  return (
    <section id="pricing" className="py-20 bg-brand-gray/30 border-y border-gray-100 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808002_1px,transparent_1px),linear-gradient(to_bottom,#80808002_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3.5 py-1.5 rounded-full">
            GT
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
            Frequently Asked & Questions
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed font-semibold">
            Select a business topic below to explore integration capabilities, security SLAs, or accounting pipeline formulas.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setActiveCategory(cat.value);
                setOpenId(null); 
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat.value
                  ? "bg-brand-orange text-white shadow-sm shadow-brand-orange/10"
                  : "text-gray-500 hover:text-gray-800 hover:bg-white bg-white/50 border border-gray-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-3 bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 shadow-sm">
          {currentQuestions && currentQuestions.length > 0 ? (
            currentQuestions.map((q) => {
              const isOpen = openId === q.id;

              return (
                <div
                  key={q.id}
                  className={`border rounded-xl transition-all ${
                    isOpen ? "border-brand-orange bg-brand-gray/15" : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(q.id)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-sans font-bold text-sm sm:text-base text-gray-800 hover:text-brand-orange transition-colors cursor-pointer"
                  >
                    <span className="pr-4 leading-snug">{q.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-brand-orange shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium border-t border-gray-100 mt-1 animate-in fade-in slide-in-from-top-1 duration-200">
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-center text-xs text-gray-500 py-4">No questions compiled for this segment.</p>
          )}
        </div>

        <div className="mt-8 text-center bg-brand-orange/5 border border-brand-orange/10 rounded-xl p-4">
          <p className="text-xs text-gray-600 font-semibold flex items-center justify-center flex-wrap gap-2">
            <HelpCircle className="w-4 h-4 text-brand-orange shrink-0" />
            <span>Have custom pipeline compliance requirements or proprietary accounting formulas?</span>
            <a href="#demo" className="text-brand-orange hover:underline font-bold inline-flex items-center space-x-1">
              <span>Connect with a Solutions Architect</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
