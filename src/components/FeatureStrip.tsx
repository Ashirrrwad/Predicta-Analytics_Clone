import React from "react";


const CloudBasedIcon = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#4A2E80]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 68a18 18 0 0 1-2-35.9A22 22 0 0 1 70 30.1a16 16 0 0 1 2 31.9" />
    <circle cx="50" cy="58" r="6" />
    <path d="M50 48v4M50 64v4M40 58h4M56 58h4M43 51l3 3M54 62l3 3M43 65l3-3M54 51l3 3" />
  </svg>
);

const FreeTrialIcon = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#4A2E80]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="20" y="24" width="60" height="56" rx="8" />
    <path d="M35 16v12M65 16v12M20 38h60" />
    <text x="50" y="66" textAnchor="middle" fill="currentColor" fontSize="26" fontWeight="bold" fontFamily="Space Grotesk, sans-serif">14</text>
  </svg>
);

const AutomatedDashboardsIcon = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#4A2E80]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="18" y="22" width="64" height="56" rx="8" />
    <path d="M26 50l12-14l12 10l20-20" />
    <circle cx="26" cy="50" r="2.5" fill="currentColor" />
    <circle cx="38" cy="36" r="2.5" fill="currentColor" />
    <circle cx="50" cy="46" r="2.5" fill="currentColor" />
    <circle cx="70" cy="26" r="2.5" fill="currentColor" />
    <path d="M26 64h12M44 64h6" />
    <circle cx="66" cy="58" r="8" />
    <path d="M66 58l5-5" />
  </svg>
);

const CustomIntegrationsIcon = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#4A2E80]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M25 45V30a5 5 0 0 1 5-5h15" />
    <path d="M55 25h15a5 5 0 0 1 5 5v15" />
    <path d="M25 55v15a5 5 0 0 0 5 5h15" />
    <path d="M55 75h15a5 5 0 0 0 5-5V55" />
    
    <path d="M45 35a5 5 0 0 1 10 0" />
    <path d="M45 65a5 5 0 0 1 10 0" />
    <path d="M35 45a5 5 0 0 1 0 10" />
    <path d="M65 45a5 5 0 0 1 0 10" />
    
    <path d="M50 18v7M50 75v7M18 50h7M75 50h7" />
    <circle cx="50" cy="18" r="2.5" fill="currentColor" />
    <circle cx="50" cy="82" r="2.5" fill="currentColor" />
    <circle cx="18" cy="50" r="2.5" fill="currentColor" />
    <circle cx="82" cy="50" r="2.5" fill="currentColor" />
  </svg>
);

const ScalableTeamsIcon = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#4A2E80]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="40" r="9" />
    <path d="M30 68c0-10 9-16 20-16s20 6 20 16" />
    
    <circle cx="34" cy="46" r="7" />
    <path d="M18 68c0-7 6-12 14-12c2 0 4 .5 5.7 1.3" />
    
    <circle cx="66" cy="46" r="7" />
    <path d="M68 56c8 0 14 5 14 12M62.3 57.3c1.7-.8 3.7-1.3 5.7-1.3" />
  </svg>
);

export default function FeatureStrip() {
  return (
    <section className="bg-white py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          <div className="md:col-span-2 bg-white border border-[#4A2E80] rounded-2xl p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group">
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <CloudBasedIcon />
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#4A2E80] uppercase tracking-tight mb-4">
              100% Cloud-Based
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[240px] font-medium">
              No IT team needed <br /> just plug and play
            </p>
          </div>

          <div className="md:col-span-2 bg-white border border-[#4A2E80] rounded-2xl p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group">
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <FreeTrialIcon />
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#4A2E80] uppercase tracking-tight mb-4">
              14-Day Free Trial
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[240px] font-medium">
              No credit card <br /> required
            </p>
          </div>

          <div className="md:col-span-2 bg-white border border-[#4A2E80] rounded-2xl p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group">
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <AutomatedDashboardsIcon />
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#4A2E80] uppercase tracking-tight mb-4">
              Automated Dashboards
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[240px] font-medium">
              Impress stakeholders with <br /> real-time reports
            </p>
          </div>

          <div className="md:col-span-3 bg-white border border-[#4A2E80] rounded-2xl p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group">
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <CustomIntegrationsIcon />
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#4A2E80] uppercase tracking-tight mb-4">
              Custom Integrations
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[340px] font-medium">
              Tailor your workspace with <br /> flexible connectors
            </p>
          </div>

          <div className="md:col-span-3 bg-white border border-[#4A2E80] rounded-2xl p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group">
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              <ScalableTeamsIcon />
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#4A2E80] uppercase tracking-tight mb-4">
              Scalable for All Teams
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[420px] font-medium">
              Whether you're a startup or an enterprise, <br /> Predicta Analytics grows with your business
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
