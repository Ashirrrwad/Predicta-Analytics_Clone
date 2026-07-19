import { ArrowRight, Sparkles } from "lucide-react";

interface HomeCtaBlockProps {
  onOpenDemo: () => void;
}

export default function HomeCtaBlock({ onOpenDemo }: HomeCtaBlockProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-[#1A1A1A] via-gray-900 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <span className="text-brand-yellow font-mono font-bold tracking-[0.25em] text-xs uppercase bg-brand-yellow/10 px-4 py-1.5 rounded-full inline-block">
          Gain Actionable Insights into your Business
        </span>

        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Your All-in-One E-Business Analytics Platform
        </h2>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto font-medium">
          Predicta Analytics is the single source of truth for your business performance. It’s not just a marketing analytics tools a complete reporting software solution built for marketers, e-commerce leaders, and finance teams. Stop switching between tools. Start seeing the full picture, all in one place.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange/90 active:scale-95 text-white px-8 py-4 rounded font-bold text-sm tracking-wider uppercase transition-all shadow-lg shadow-brand-orange/20 cursor-pointer flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Request a Free Demo</span>
          </button>
          
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto text-center border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 active:scale-95 text-white px-8 py-4 rounded font-bold text-sm tracking-wider uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Take control of your data</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-gray-500 font-mono tracking-wider pt-2 uppercase">
          Take control of your data with Predicta Analytics.
        </p>

      </div>
    </section>
  );
}
