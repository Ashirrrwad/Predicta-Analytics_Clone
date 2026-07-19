import React, { useState } from "react";
import { Mail, Check, Sparkles, Loader2, BarChart2 } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError("Email address is required.");
      return;
    } else if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setEmail("");
    }, 1200);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden border-b border-gray-100">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808002_1px,transparent_1px),linear-gradient(to_bottom,#80808002_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-brand-orange/5 border border-brand-orange/15 rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-1.5 bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/10 text-brand-orange">
              <Sparkles className="w-3.5 h-3.5 fill-brand-orange" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                BI INTEL REPORT
              </span>
            </div>
            
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-900 tracking-tight leading-tight">
              Join my newsletter
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
              Receive fresh articles straight in your inbox, every Friday morning. I also share interesting finds from the internet!
            </p>

            {/* Email form */}
            {isSuccess ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center space-x-3 text-emerald-800 animate-in fade-in zoom-in-95 duration-200">
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">Thank you for joining my newsletter! Check your inbox this Friday.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      className={`w-full bg-white border rounded-xl py-3.5 pl-11 pr-4 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange/10 focus:bg-white transition-all ${
                        error ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-brand-orange"
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="brand-button text-white px-6 py-3.5 rounded text-sm font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center space-x-1.5 cursor-pointer shrink-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Subscribing...</span>
                      </>
                    ) : (
                      <span>Subscribe</span>
                    )}
                  </button>
                </div>
                {error && (
                  <p className="text-xs text-red-500 font-semibold pl-1.5 mt-1">{error}</p>
                )}
                <p className="text-[10px] text-gray-400 mt-2 font-medium">
                  Weekly newsletter only. No spam, unsubscribe at any time.
                </p>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100 max-w-[320px] w-full relative">
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-brand-orange animate-ping opacity-15" />
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-brand-orange text-white text-[10px] font-bold flex items-center justify-center shadow-md">
                3
              </div>

              <div className="flex items-center space-x-2 border-b border-gray-100 pb-3 mb-3">
                <BarChart2 className="w-4 h-4 text-brand-orange" />
                <span className="text-[10px] font-mono font-bold text-gray-400">METRICS_FUNNEL // OPTIMIZED</span>
              </div>

              <div className="space-y-2">
                <div className="p-2 bg-blue-50/70 border border-blue-100 rounded-lg text-center">
                  <p className="text-[10px] font-mono font-bold text-blue-500">Ad Click Campaigns</p>
                  <p className="text-xs font-bold text-gray-800">100% Volume</p>
                </div>
                <div className="p-2 bg-purple-50/70 border border-purple-100 rounded-lg text-center max-w-[90%] mx-auto">
                  <p className="text-[10px] font-mono font-bold text-purple-500">Cart Addition Sessions</p>
                  <p className="text-xs font-bold text-gray-800">48.2% Conversion</p>
                </div>
                <div className="p-2 bg-emerald-50/70 border border-emerald-100 rounded-lg text-center max-w-[80%] mx-auto">
                  <p className="text-[10px] font-mono font-bold text-emerald-500">Ledger Checkout Pay</p>
                  <p className="text-xs font-bold text-gray-800">32.4% Net Margin</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
