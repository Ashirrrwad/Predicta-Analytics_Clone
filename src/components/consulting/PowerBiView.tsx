import React from "react";
import { 
  Sparkles, 
  Layers, 
  Workflow, 
  Activity, 
  Cpu, 
  Network, 
  ShieldCheck, 
  FolderOpen, 
  Compass, 
  Database,
  BarChart3,
  Users,
  Check,
  ShoppingBag,
  DollarSign,
  Milestone,
  FileSpreadsheet,
  Cloud,
  Server
} from "lucide-react";

interface PowerBiViewProps {
  onOpenDemo: () => void;
}

export default function PowerBiView({ onOpenDemo }: PowerBiViewProps) {
  
  const endToEndServices = [
    {
      title: "Power BI Dashboards & Visualisations",
      desc: "Visualise your KPIs and performance metrics with impactful Power BI dashboards. Our Power BI consulting team designs interactive, real-time reports that empower your business leaders with meaningful insights. With the help of a seasoned Power BI consultant, your team can quickly identify trends and make informed decisions.",
      icon: BarChart3
    },
    {
      title: "Custom API Integration (Python)",
      desc: "Extend your data ecosystem through seamless integration using Python APIs. Our Power BI experts facilitate seamless data communication between platforms, enabling your dashboards to reflect comprehensive, up-to-date information from across your business tools.",
      icon: Cpu
    },
    {
      title: "SQL & Azure BI Solutions",
      desc: "Our business intelligence consulting services extend beyond Power BI. We implement high-performance analytics using SQL and Azure-based tools. From scalable data warehousing to seamless data modelling, our solutions ensure that your data pipeline is efficient, secure, and ready for informed decisions.",
      icon: Database
    },
    {
      title: "Azure Data Factory Integration",
      desc: "As part of our Power BI consulting services, we integrate Azure Data Factory to automate your ETL workflows. Whether you’re migrating from on-premise systems or setting up cloud data operations, we streamline your data movement and transformation processes.",
      icon: Workflow
    }
  ];

  const industries = [
    {
      title: "Healthcare & Life Sciences",
      desc: "Patient care dashboards solutions",
      icon: Activity,
      color: "bg-emerald-500/10 text-emerald-500"
    },
    {
      title: "Retail & E-Commerce",
      desc: "Inventory tracking, sales analytics",
      icon: ShoppingBag,
      color: "bg-orange-500/10 text-orange-500"
    },
    {
      title: "Finance & Insurance",
      desc: "Revenue forecasting, compliance reports",
      icon: DollarSign,
      color: "bg-blue-500/10 text-blue-500"
    },
    {
      title: "Manufacturing",
      desc: "Production metrics, downtime analysis",
      icon: Cpu,
      color: "bg-purple-500/10 text-purple-500"
    },
    {
      title: "Government & Public Sector",
      desc: "Program performance tracking, citizen services",
      icon: Milestone,
      color: "bg-slate-500/10 text-slate-500"
    }
  ];

  const whyChooseUsBullets = [
    "Customised BI solutions - not just templates",
    "Enterprise-level architecture & governance",
    "Rapid delivery with agile methodologies",
    "Expert Power BI consultants and ongoing support"
  ];

  const techStack = [
    {
      title: "Power BI",
      desc: "Custom dashboards, data modelling, DAX, Power Query",
      icon: BarChart3
    },
    {
      title: "Azure Data Factory",
      desc: "Automated ETL workflows",
      icon: Workflow
    },
    {
      title: "Microsoft BI Tools",
      desc: "SSIS, SSRS, SSAS",
      icon: Layers
    },
    {
      title: "Cloud Platforms",
      desc: "Azure SQL, Azure Analysis Services",
      icon: Cloud
    },
    {
      title: "Data Warehousing",
      desc: "Scalable, enterprise-grade solutions",
      icon: Database
    },
    {
      title: "Integrations",
      desc: "SharePoint, Excel, 3rd-party cloud APIs",
      icon: FileSpreadsheet
    },
    {
      title: "Hybrid Environments",
      desc: "On-prem and cloud gateway connectivity",
      icon: Server
    }
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* hero */}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 lg:p-16 shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
              Power BI Consulting Services
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] tracking-tight leading-none uppercase">
              Practical, Insight-Driven Decision Making
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              Whether you need to modernise your data warehouse, automate your pipelines, or build a smarter analytics foundation, we tailor end-to-end strategies that transform your data into actionable insight.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="brand-button text-white px-6 py-3.5 rounded text-xs font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                Talk to a Power BI Expert
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Power BI dashboard preview graphic */}
            <div className="w-full max-w-sm aspect-video sm:aspect-square bg-[#1A1A1A] rounded-2xl p-6 text-white flex flex-col justify-between shadow-2xl border border-gray-800">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[10px] font-mono text-brand-orange">
                  <span>★ POWER_BI_EMBED_GATEWAY</span>
                  <span className="text-brand-orange">● ONLINE</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="space-y-2 text-xs font-mono text-gray-400">
                  <p className="font-bold text-white uppercase tracking-tight">Report Status:</p>
                  <p>✔ Active Users: 1,429</p>
                  <p>✔ DAX Query Speeds: &lt; 150ms</p>
                  <p>✔ Gateway Sync: 4m ago</p>
                </div>
              </div>
              <div className="p-3 bg-brand-orange/10 border border-brand-orange/20 rounded-xl text-[10px] text-brand-orange font-bold font-mono">
                ENTERPRISE ROW LEVEL SECURITY (RLS) ACTIVE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Power BI Consulting Services Section */}
      <div className="space-y-10">
        <div className="max-w-4xl space-y-4">
          <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
            Our Offerings
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A] tracking-tight uppercase leading-none">
            End-to-End Power BI Consulting Services
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
            Unlock the full potential of your data with tailored Power BI consulting services. We help organisations make data-driven decisions by delivering intuitive dashboards and scalable BI architectures. Our services are designed to match your business needs, whether you’re just starting or optimising an existing BI setup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {endToEndServices.map((service, i) => (
            <div key={i} className="bg-white border border-gray-100 p-8 rounded-2xl hover:border-brand-orange/30 transition-all shadow-xs space-y-4 flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-brand-orange/5 text-brand-orange rounded-xl flex items-center justify-center transition-colors group-hover:bg-brand-orange group-hover:text-white">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-sans font-black text-base text-[#1A1A1A] leading-tight group-hover:text-brand-orange transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
              <div className="pt-2 text-[10px] font-mono font-bold text-brand-orange uppercase tracking-wider">
                ★ Rs-service
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*Why Choose Us  */}
      <div className="bg-white border border-gray-100 p-8 sm:p-12 lg:p-16 rounded-3xl relative overflow-hidden shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
              Why Choose Us
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A] tracking-tight uppercase leading-none">
              Why Choose Us as Your Power BI Consulting Company?
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              As a Power BI consulting company, we are driven by making your data work harder for you. With a deep understanding of Microsoft’s BI stack and agile execution, we deliver value fast and support you throughout your BI transformation.
            </p>
          </div>
          <div className="lg:col-span-5 bg-[#F7F7F7] p-6 sm:p-8 rounded-2xl border border-gray-100 space-y-4">
            <h4 className="text-xs font-mono font-black text-brand-orange uppercase tracking-wider flex items-center space-x-1">
              <span>★</span> <span>Our Commitments</span>
            </h4>
            <ul className="space-y-4">
              {whyChooseUsBullets.map((bullet, i) => (
                <li key={i} className="flex items-start space-x-3 text-xs font-bold text-gray-700">
                  <div className="w-5 h-5 bg-brand-orange/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-brand-orange" />
                  </div>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 text-[10px] font-mono font-bold text-gray-400 border-t border-gray-200">
              ED DESIGN MODULE
            </div>
          </div>
        </div>
      </div>

      {/*Industries We Support Section */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
            Target Sectors
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight uppercase">
            Industries We Support
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm font-medium leading-relaxed">
            Our POWER BI consulting services are used by clients in sectors where accuracy, reporting consistency, and compliance are essential. Each solution is customised to the reporting language of the specific industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {industries.map((ind, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl space-y-4 hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${ind.color}`}>
                  <ind.icon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-sans font-black text-xs text-[#1A1A1A] leading-tight uppercase tracking-tight">
                    {ind.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              </div>
              <div className="pt-2 text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                Rs-service
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*We Work With & Technical Stack Expertise Section */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-12 lg:p-16 rounded-3xl relative overflow-hidden border border-gray-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl -z-10" />
        <div className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-brand-orange text-[10px] font-mono tracking-widest font-black uppercase bg-brand-orange/20 px-3 py-1.5 rounded-full inline-block">
              We Work With
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-white leading-none">
              Our Technical Stack Expertise
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-medium">
              Our Power BI consultants are trained across Microsoft’s full BI stack, cloud infrastructure, and various third-party data tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((tech, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3 hover:border-brand-orange/40 transition-colors">
                <div className="w-10 h-10 bg-brand-orange/20 text-brand-orange rounded-xl flex items-center justify-center">
                  <tech.icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-black text-sm text-white uppercase tracking-tight">
                    {tech.title}
                  </h4>
                  <p className="text-gray-400 text-xs font-medium leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
