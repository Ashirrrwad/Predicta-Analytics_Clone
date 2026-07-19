import { Zap, HelpCircle, ArrowUpRight } from "lucide-react";

export default function ValueBanner({ onOpenDemo }: { onOpenDemo: () => void }) {
  return (
    <section className="py-20 relative overflow-hidden bg-brand-black text-white">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute -top-40 right-1/4 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-100px] left-10 w-[500px] h-[500px] bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center space-x-1.5 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
          <Zap className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-yellow">
            UNIFIED COMMAND CENTER
          </span>
        </div>

        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight max-w-3xl mx-auto">
          Scale Your Annual Operations with Predictive Accuracy
        </h2>

        <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
          Whether you are managing multi-brand marketing budgets, high-velocity e-commerce inventory cycles, or board-level SaaS profit ledgers, Predicta organizes your data layer to eliminate blindspots and drive real gross margins.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto brand-button text-white font-bold px-8 py-4 rounded text-sm shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center space-x-1.5"
          >
            <span>Request a Free Demo Workspace</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <a
            href="#pricing"
            className="w-full sm:w-auto text-center border border-white/20 hover:border-white/40 hover:bg-white/5 active:scale-95 text-white font-semibold px-8 py-4 rounded-xl transition-all"
          >
            Compare Growth vs Enterprise
          </a>
        </div>

      </div>
    </section>
  );
}
