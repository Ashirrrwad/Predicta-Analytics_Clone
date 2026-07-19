import { useState } from "react";
import { Globe, ArrowRight, CheckCircle2, Sparkles, Check, Laptop, Palette, ShieldCheck, MailOpen } from "lucide-react";
// @ts-ignore
import whiteLabelIllustration from "../assets/images/white_label_agency_illustration_1784360076396.jpg";

interface Props {
  onOpenDemo: () => void;
}

export default function WhiteLabelSeoView({ onOpenDemo }: Props) {
  const [customBrandName, setCustomBrandName] = useState("Acme Agency");
  const [customPrimaryColor, setCustomPrimaryColor] = useState("#000000");

  const agencyFeatures = [
    {
      title: "Custom Domains & Portals",
      desc: "Host all client-facing dashboard views directly on your own subdomain (e.g., reports.youragency.com) with automated free SSL provisioned.",
    },
    {
      title: "Bespoke Brand Theme Styling",
      desc: "Upload your company's high-resolution logo, set your primary and secondary brand colors, and configure tailored typography styles.",
    },
    {
      title: "Scheduled PDF & Email Delivery",
      desc: "Send automated reports on a daily, weekly, or monthly schedule directly from your own custom SMTP email address (e.g., reports@youragency.com).",
    },
    {
      title: "Multi-Client Tenant Console",
      desc: "Organize client access levels, assign individual dashboards to specific companies, and monitor overall user session logs.",
    },
  ];

  const valueProps = [
    "No engineering overhead or custom database server upkeep",
    "Establish instant brand authority and client retention rates",
    "API sync capabilities with Semrush, Ahrefs, GSC, and Screaming Frog",
    "GDPR compliant, secured multi-tenant architecture",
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
                <Globe className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-orange">
                  AGENCY REBRANDING
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-tight">
                White Label SEO <br />
                <span className="text-brand-orange">Reporting Software</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
                Scale your digital marketing agency without the heavy engineering overhead. Deliver fully branded, white-labeled technical SEO crawl summaries, organic ranking trackers, and attribution dashboards under your own custom domain.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenDemo}
                  className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Start White Labeling</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-4 border-l border-gray-200 pl-4 py-1">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono font-extrabold text-gray-800 uppercase tracking-widest">
                      FULLY BRANDED
                    </span>
                    <span className="block text-[9px] font-medium text-gray-400">
                      Subdomains & Logo SMTP
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src={whiteLabelIllustration} 
                  alt="White Label Agency Analytics Illustration" 
                  className="w-full h-auto rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-2xl blur-xl" />
                <div className="relative bg-white rounded-2xl p-5 border border-gray-150 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-orange" />
                      <span className="text-xs font-mono font-bold text-gray-400">WHITE_LABEL // THEME_CONFIG</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded">
                      ACTIVE PREVIEW
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <label className="font-bold text-gray-500 block uppercase font-mono text-[9px]">Agency Brand Name</label>
                        <input
                          type="text"
                          value={customBrandName}
                          onChange={(e) => setCustomBrandName(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 font-medium text-gray-800 text-xs focus:outline-none focus:border-brand-orange"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-gray-500 block uppercase font-mono text-[9px]">Brand Accent Color</label>
                        <div className="flex space-x-2">
                          <input
                            type="color"
                            value={customPrimaryColor}
                            onChange={(e) => setCustomPrimaryColor(e.target.value)}
                            className="w-8 h-8 p-0 rounded-md border border-gray-200 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={customPrimaryColor}
                            onChange={(e) => setCustomPrimaryColor(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-1.5 text-center font-mono text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-4 rounded-xl border border-dashed border-gray-200 space-y-3.5 bg-gray-50/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold font-mono" style={{ backgroundColor: customPrimaryColor }}>
                            {customBrandName.charAt(0)}
                          </div>
                          <span className="font-sans font-bold text-xs text-gray-700">{customBrandName}</span>
                        </div>
                        <span className="text-[9px] font-mono font-bold text-gray-400">reports.yourdomain.com</span>
                      </div>

                      <div className="space-y-2 text-[11px]">
                        <div className="h-2 bg-gray-200 rounded-full w-2/3" />
                        <div className="h-2 bg-gray-200 rounded-full w-full" />
                        <div className="h-2 bg-gray-200 rounded-full w-1/2" />
                      </div>

                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                        <span>Powered by {customBrandName}</span>
                        <span className="font-bold" style={{ color: customPrimaryColor }}>VIEW RANKINGS →</span>
                      </div>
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
              Agency Platform Features
            </h2>
            <div className="w-12 h-1 bg-brand-orange mx-auto rounded-full" />
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              Deliver pixel-perfect visual brand compliance across every single technical report you distribute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {agencyFeatures.map((feat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-150 hover:border-brand-orange/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-5 text-brand-orange">
                    {idx === 0 && <Laptop className="w-5 h-5" />}
                    {idx === 1 && <Palette className="w-5 h-5" />}
                    {idx === 2 && <MailOpen className="w-5 h-5" />}
                    {idx === 3 && <ShieldCheck className="w-5 h-5" />}
                  </div>
                  <h4 className="font-sans font-bold text-xs text-[#1A1A1A] uppercase tracking-wider mb-2 font-mono">
                    {feat.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center space-x-1 text-[9px] font-mono tracking-widest uppercase text-brand-orange font-bold">
                  <span>Custom Config</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-2.5 py-1 rounded-md">
                AGENCY EFFICIENCY
              </span>
              <h2 className="font-display font-black text-3xl text-[#1A1A1A] tracking-tight">
                Instantly Brand Every Technical Graph and Summary Page
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
                Keep clients engaged with real-time analytics dashboards that look like you spent millions of dollars building them from scratch in-house.
              </p>
              <div className="space-y-3 pt-2">
                {valueProps.map((bullet, i) => (
                  <div key={i} className="flex items-start space-x-2.5">
                    <div className="bg-brand-orange/10 text-brand-orange p-1 rounded mt-0.5 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs text-gray-700 font-semibold leading-relaxed">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-brand-gray/20 rounded-3xl p-6 sm:p-8 border border-gray-150 space-y-4">
              <h3 className="font-sans font-extrabold text-base text-[#1A1A1A]">
                Ready to elevate your SEO reporting experience?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Connect your account, add your domain, select your company color palette, and let Predicta Analytics automate and host everything for you. Let's schedule a walkthrough to configure your agency tenant workspace.
              </p>
              <button
                onClick={onOpenDemo}
                className="bg-[#1A1A1A] text-white hover:bg-black font-bold px-5 py-2.5 rounded-lg text-xs transition-all inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Request Custom Branding Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <Sparkles className="w-8 h-8 text-brand-orange mx-auto animate-pulse" />
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl max-w-2xl mx-auto tracking-tight">
            Start Unlocking Client Retention Today
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
            Give your agency the tools to win and retain high-paying enterprise accounts. Schedule automated scheduled emails and live dashboards in seconds.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Book a Consultation with SEO expert</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
