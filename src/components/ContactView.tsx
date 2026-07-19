import DemoForm from "./DemoForm";
import { Mail, Phone, MapPin, ShieldCheck, HelpCircle } from "lucide-react";
// @ts-ignore
import contactSupportIllustration from "../assets/images/contact_support_illustration_1784360098337.jpg";

export default function ContactView() {
  return (
    <div className="bg-[#F7F7F7] min-h-screen pt-28 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-brand-orange font-bold tracking-[0.2em] text-xs uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block border border-brand-orange/15 animate-pulse duration-[3000ms]">
            UNIFIED SUPPORT
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-none">
            Get in Touch with <br />
            Our <span className="text-brand-orange">BI Engineers</span>.
          </h1>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-medium">
            Have questions about system capabilities, custom general ledger schema configurations, or SOC2 data isolation policies? Let us assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-start">
          
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-md relative overflow-hidden flex items-center justify-center">
              <img 
                src={contactSupportIllustration} 
                alt="Contact Engineering Support Illustration" 
                className="w-full h-auto rounded-2xl object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="dashboard-card bg-white p-6 sm:p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-orange"></div>
              
              <h3 className="text-sm font-bold text-[#1A1A1A] uppercase tracking-wider mb-6">Immediate Support Channels</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-3.5 text-xs font-bold text-gray-600">
                  <div className="w-9 h-9 bg-orange-50 text-brand-orange rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">HOTLINE PRIORITY</span>
                    <a href="tel:+18884503282" className="text-sm font-black text-[#1A1A1A] hover:text-brand-orange transition-colors mt-0.5 block">
                      +1 (888) PREDICTA
                    </a>
                    <p className="text-[10px] text-gray-400 mt-1">Average wait time under 45 seconds.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 text-xs font-bold text-gray-600 pt-4 border-t border-gray-50">
                  <div className="w-9 h-9 bg-orange-50 text-brand-orange rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">EMAIL QUEUE</span>
                    <a href="mailto:solutions@predictaanalytics.io" className="text-sm font-black text-[#1A1A1A] hover:text-brand-orange transition-colors mt-0.5 block">
                      solutions@predictaanalytics.io
                    </a>
                    <p className="text-[10px] text-gray-400 mt-1">Technical response guaranteed within 3 hours.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-card bg-[#1A1A1A] text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Corporate Office Addresses</h3>
              
              <div className="space-y-6 text-xs font-medium text-gray-300">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white text-[11px] font-mono uppercase tracking-wider">San Francisco HQ</p>
                    <p className="mt-0.5 leading-relaxed text-gray-400">100 Pine Street, Floor 18, San Francisco, CA 94111</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pt-4 border-t border-white/10">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white text-[11px] font-mono uppercase tracking-wider">Austin Operations</p>
                    <p className="mt-0.5 leading-relaxed text-gray-400">701 Brazos Street, Suite 500, Austin, TX 78701</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center space-x-3 text-emerald-800">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
              <p className="text-[10px] leading-relaxed font-semibold">
                Any project briefs shared through this form are protected by mutal non-disclosure covenants and stored in SOC2 isolated database spaces.
              </p>
            </div>

          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <DemoForm />
          </div>

        </div>

      </div>
    </div>
  );
}
