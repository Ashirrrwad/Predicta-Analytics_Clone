import React from "react";
import { ArrowRight, HelpCircle, Shield, Check, LifeBuoy, Activity, Layout, ShieldAlert, CheckCircle, Star } from "lucide-react";

interface ManagedBiViewProps {
  onOpenDemo: () => void;
  onSubServiceChange: (sub: "managed-bi" | "web-development" | "web-maintenance" | "data-load-monitoring" | "bi-helpdesk" | "power-bi") => void;
}

export default function ManagedBiView({ onOpenDemo, onSubServiceChange }: ManagedBiViewProps) {
  const testimonials = [
    {
      name: "Aarav Mehra",
      rating: 5,
      title: "Exceeded My Expectations",
      review: "Honestly, I wasn’t sure what to expect at this price point, but it turned out to be a great purchase. The quality is solid, performance is consistent, and the customer support was surprisingly quick to respond. Definitely a good find for the budget."
    },
    {
      name: "Stephen Chow",
      rating: 5,
      title: "Smooth and Easy Experience",
      review: "Setting everything up took just a few minutes, and it’s been running flawlessly since. I love how user-friendly the interface is — clean, organized, and intuitive. It’s a perfect option for anyone who wants a hassle-free experience."
    },
    {
      name: "Tom Russo",
      rating: 5,
      title: "Impressive Features for the Price",
      review: "You usually expect some compromises with affordable options, but not this one. The range of features is fantastic, and everything works seamlessly. A few small updates would make it even better, but overall, I’m really happy."
    },
    {
      name: "Meera Iyer",
      rating: 4,
      title: "Simple Yet Powerful",
      review: "I’ve been using this for over a month, and it’s been great. The design is minimal but efficient, and it gets the job done without any unnecessary complexity. It’s perfect for professionals who prefer straightforward tools that work."
    },
    {
      name: "Marisa Olsen",
      rating: 4,
      title: "Worth Every Penny",
      review: "The combination of quality, performance, and pricing is just right. It delivers consistent results without breaking the bank. I’ve already recommended it to a couple of friends who were looking for something reliable and affordable."
    },
    {
      name: "Priya Deshmukh",
      rating: 4,
      title: "Reliable and Well-Designed",
      review: "This product stands out for how thoughtfully it’s built. Everything feels well-tested and polished, and it’s rare to find something this dependable in its category. Great work — I’ll definitely stick with it for a long time."
    }
  ];

  return (
    <div className="animate-in fade-in duration-300">
      
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-20 border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-brand-orange font-bold tracking-[0.2em] text-[10px] uppercase bg-brand-orange/10 px-3.5 py-1 rounded-full inline-block border border-brand-orange/15 animate-pulse duration-[3000ms]">
              Predicta Operations
            </span>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-none">
              Managed <span className="text-brand-orange">BI Services</span>
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm max-w-xl mx-auto font-medium leading-relaxed">
              Unlock the power of reliable enterprise business intelligence pipelines, responsive helpdesk desks, and high-performance Power BI environments.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={onOpenDemo}
                className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Request BI Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-center font-display font-black text-xl sm:text-2xl text-[#1A1A1A] mb-8">
              Why Managed BI Services with Predicta?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-150 flex flex-col items-start hover:border-brand-orange/30 transition-all">
                <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange mb-4 shrink-0">
                  <LifeBuoy className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#1A1A1A] mb-1">End-User Support</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Helpdesk & BAU services to keep your teams productive and unblocked.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-150 flex flex-col items-start hover:border-brand-orange/30 transition-all">
                <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange mb-4 shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#1A1A1A] mb-1">Reliable Data Pipelines</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Always-on monitoring & quick failure diagnostics and resolution.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-150 flex flex-col items-start hover:border-brand-orange/30 transition-all">
                <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange mb-4 shrink-0">
                  <Layout className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#1A1A1A] mb-1">Optimized Dashboards</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Power BI performance tuning, DAX engineering, and strict governance framework.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-150 flex flex-col items-start hover:border-brand-orange/30 transition-all">
                <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange mb-4 shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#1A1A1A] mb-1">Secure & Cost-Effective</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Best practices for absolute compliance, optimal licensing, and Azure cost reductions.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8F9FA] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Portfolio Comparison Overview
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-medium">
              At a Glance: Choose the ideal support focus for your team's analytics setup
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-150 font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Service Area</th>
                    <th className="py-4 px-6">Focus</th>
                    <th className="py-4 px-6">Ideal For</th>
                    <th className="py-4 px-6">Key Benefits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-600">
                  <tr 
                    onClick={() => onSubServiceChange("data-load-monitoring")}
                    className="hover:bg-gray-50/50 cursor-pointer hover:text-brand-orange transition-all duration-200"
                  >
                    <td className="py-4 px-6 font-bold text-[#1A1A1A]">Data Load Monitoring</td>
                    <td className="py-4 px-6">Pipelines & Job Monitoring</td>
                    <td className="py-4 px-6">IT/Data teams running Azure ETL/ADF/DBX</td>
                    <td className="py-4 px-6 text-brand-orange">Reliable pipelines, reduced downtime, cost efficiency</td>
                  </tr>
                  <tr 
                    onClick={() => onSubServiceChange("bi-helpdesk")}
                    className="hover:bg-gray-50/50 cursor-pointer hover:text-brand-orange transition-all duration-200"
                  >
                    <td className="py-4 px-6 font-bold text-[#1A1A1A]">BI Helpdesk & BAU</td>
                    <td className="py-4 px-6">User & Operational Support</td>
                    <td className="py-4 px-6">Business teams relying on BI for daily ops</td>
                    <td className="py-4 px-6 text-brand-orange">Faster issue resolution, stronger adoption</td>
                  </tr>
                  <tr 
                    onClick={() => onSubServiceChange("power-bi")}
                    className="hover:bg-gray-50/50 cursor-pointer hover:text-brand-orange transition-all duration-200"
                  >
                    <td className="py-4 px-6 font-bold text-[#1A1A1A]">Power BI Managed Service</td>
                    <td className="py-4 px-6">Admin, Optimization & Governance</td>
                    <td className="py-4 px-6">Organizations scaling Power BI adoption</td>
                    <td className="py-4 px-6 text-brand-orange">Improved performance, compliance, ROI</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded">
              SERVICE PORTFOLIO
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A]">
              Our Managed BI Service Portfolio
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-medium leading-relaxed">
              We bundle technology, expertise, and support into three specialized service lines to meet your custom needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div 
              onClick={() => onSubServiceChange("data-load-monitoring")}
              className="bg-gray-50 p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:border-brand-orange/30 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-150 text-brand-orange shrink-0">
                  <Activity className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1A1A1A] group-hover:text-brand-orange transition-colors">Data Load Monitoring & Issue Resolution</h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                  We provide real-time monitoring for Azure Data Factory and Databricks, with instant failure alerts, fast issue resolution, daily pipeline reports, performance optimization, and automated SLA tracking, ensuring smooth and reliable data operations.
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSubServiceChange("data-load-monitoring");
                }}
                className="mt-8 group inline-flex items-center space-x-1 text-xs font-bold text-brand-orange hover:text-brand-orange/85 focus:outline-none cursor-pointer self-start"
              >
                <span>Read More about Data Load Monitoring Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Service 2 */}
            <div 
              onClick={() => onSubServiceChange("bi-helpdesk")}
              className="bg-gray-50 p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:border-brand-orange/30 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-150 text-brand-orange shrink-0">
                  <LifeBuoy className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1A1A1A] group-hover:text-brand-orange transition-colors">BI Helpdesk & BAU Support</h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                  We manage incidents and SLAs, support user queries across dashboards and reports, handle routine BAU checks and updates, and provide minor enhancements and functional guidance to keep your analytics running smoothly.
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSubServiceChange("bi-helpdesk");
                }}
                className="mt-8 group inline-flex items-center space-x-1 text-xs font-bold text-brand-orange hover:text-brand-orange/85 focus:outline-none cursor-pointer self-start"
              >
                <span>Read More about BI Helpdesk and BAU Support</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Service 3 */}
            <div 
              onClick={() => onSubServiceChange("power-bi")}
              className="bg-gray-50 p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:border-brand-orange/30 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-150 text-brand-orange shrink-0">
                  <Layout className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#1A1A1A] group-hover:text-brand-orange transition-colors">Power BI Managed Services</h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                  We offer proactive monitoring, governance and security support, performance optimization, user training, and 24×7 incident response with monthly health reviews, keeping your Power BI environment secure, efficient, and high-performing.
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSubServiceChange("power-bi");
                }}
                className="mt-8 group inline-flex items-center space-x-1 text-xs font-bold text-brand-orange hover:text-brand-orange/85 focus:outline-none cursor-pointer self-start"
              >
                <span>Read More about Power BI Managed Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-20 bg-[#F8F9FA] border-t border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              How We Work (The Predicta Methodology)
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-medium">
              A structured roadmap ensuring absolute alignment, risk-free transitions, and ongoing enhancement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-gray-200 font-mono text-3xl font-black">01</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Assess</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Understand current BI environment setup, query bottlenecks, and support requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-gray-200 font-mono text-3xl font-black">02</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Onboard</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Securely transition analytical workloads, pipelines, and gateways into our managed framework.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-gray-200 font-mono text-3xl font-black">03</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Monitor & Support</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Proactively monitor pipeline runtimes, resolve incidents, and optimize report dashboards.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 relative">
              <span className="absolute top-4 right-4 text-gray-200 font-mono text-3xl font-black">04</span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2 mt-4">Review & Evolve</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Ongoing strategic advisory for performance improvement, security updates, and broad adoption.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Success Stories & Testimonials
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-medium">
              Read how teams streamline their operational analytics and BI infrastructure with Predicta
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-150 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1 text-amber-500 mb-3">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className={`w-3.5 h-3.5 ${sIdx < t.rating ? "fill-amber-500" : "text-gray-200"}`}
                      />
                    ))}
                  </div>
                  <h4 className="font-bold text-sm text-[#1A1A1A] mb-2">"{t.title}"</h4>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
                    "{t.review}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-200/50 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-gray-400 uppercase">Reviewer</span>
                  <span className="text-xs font-bold text-[#1A1A1A]">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-150 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
            Simplify BI Operations. Strengthen Reporting. Optimize Power BI.
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold max-w-2xl mx-auto">
            With Predicta Analytics as your Managed BI Partner, you get more than support – you get assured reliability, accelerated adoption, and future-ready BI.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/95 font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-brand-orange/15 focus:outline-none cursor-pointer"
            >
              Talk to a Managed BI Expert
            </button>
            <button
              onClick={onOpenDemo}
              className="bg-[#1A1A1A] hover:bg-black text-white font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all focus:outline-none cursor-pointer"
            >
              BI Managed Services
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
