import React, { useState } from "react";
import { 
  BarChart3, 
  Workflow, 
  Database, 
  Layers, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  Check, 
  Send, 
  Activity, 
  ShoppingBag, 
  DollarSign, 
  Cpu, 
  Milestone,
  HelpCircle
} from "lucide-react";
// @ts-ignore
import biIllustration from "../../assets/images/bi_consulting_illustration_1784360111760.jpg";

interface BiConsultingViewProps {
  onOpenDemo: () => void;
}

export default function BiConsultingView({ onOpenDemo }: BiConsultingViewProps) {
  // Contact Form State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Power BI");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const keyFeatures = [
    {
      title: "Power BI Dashboard Design & Development",
      desc: "We build intuitive Power BI dashboards tailored to your business KPIs, ensuring teams have access to the right insights at the right time.",
      icon: BarChart3
    },
    {
      title: "Azure Data Factory Integration",
      desc: "Our consultants set up automated ETL pipelines (Extract, Transform, Load) using Azure Data Factory, streamlining data flow from multiple sources into BI with minimal manual effort.",
      icon: Workflow
    },
    {
      title: "SQL & Azure SQL Database Connectivity",
      desc: "We integrate SQL Server and Azure SQL databases with BI, optimizing data models for fast, reliable, and real-time analytics.",
      icon: Database
    },
    {
      title: "Data Modeling & DAX Calculations",
      desc: "We structure your datasets with best practices in data modeling and write custom DAX (Data Analysis Expressions) for advanced analytics and KPIs.",
      icon: Layers
    },
    {
      title: "Training & Support",
      desc: "We don't just build dashboards we support your teams in mastering them through structured training and continuous assistance.",
      icon: Users
    },
    {
      title: "BI Deployment, Security & Governance",
      desc: "Our team ensures secure deployment with role-level access, content distribution, and governance policies that meet enterprise-grade standards.",
      icon: ShieldCheck
    }
  ];

  const whyChooseUs = [
    "Proactive support & BI training",
    "Customized solutions, not templates",
    "Faster delivery with agile methodology",
    "Enterprise-grade architecture & security"
  ];

  const benefits = [
    "Consolidated, single-source reporting",
    "Visual KPIs and automated alerts",
    "Improved decision-making with real-time insights",
    "Secure and governed data access",
    "Elimination of data silos",
    "Lower reporting time and manual effort"
  ];

  const industries = [
    {
      title: "Healthcare & Life Sciences",
      bullets: ["Patient care dashboards", "Operational efficiency"],
      icon: Activity,
      color: "bg-emerald-500/10 text-emerald-500"
    },
    {
      title: "Retail & E-Commerce",
      bullets: ["Inventory tracking", "Sales analytics"],
      icon: ShoppingBag,
      color: "bg-orange-500/10 text-orange-500"
    },
    {
      title: "Finance & Insurance",
      bullets: ["Revenue forecasting", "Compliance reports"],
      icon: DollarSign,
      color: "bg-blue-500/10 text-blue-500"
    },
    {
      title: "Manufacturing Sector",
      bullets: ["Production metrics", "Downtime analysis"],
      icon: Cpu,
      color: "bg-purple-500/10 text-purple-500"
    },
    {
      title: "Government & Public Sector",
      bullets: ["Program performance tracking", "Citizen services"],
      icon: Milestone,
      color: "bg-slate-500/10 text-slate-500"
    }
  ];

  const techStack = [
    "Microsoft BI stack (SQL, SSIS, SSRS, SSAS & Power BI)",
    "SQL Server, Azure SQL Database, and data warehouses",
    "Azure Data Factory (ADF) for automated ETL",
    "SharePoint, Excel, OneDrive",
    "Data gateways for hybrid cloud environments"
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* hero */}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 lg:p-16 shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
              BI Consulting Services
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] tracking-tight leading-none">
              Transform Data into Actionable Insights
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              In an era where data is your most valuable asset, turning it into actionable insights is key to staying competitive. At Predicta Analytics, we offer services that enable businesses to visualise and understand their data like never before. As your BI consulting partner, Predicta Analytics guides you through every stage of your BI journey from data preparation and integration to dashboard design and optimisation.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="brand-button text-white px-6 py-3.5 rounded text-xs font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                Talk to a BI Expert
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex flex-col space-y-6 justify-center">
            <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
              <img 
                src={biIllustration} 
                alt="BI Data Pipelines Consulting Illustration" 
                className="w-full h-auto rounded-2xl object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="w-full max-w-sm aspect-square bg-[#1A1A1A] rounded-2xl p-6 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden border border-gray-800 mx-auto">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-orange/20 rounded-full blur-2xl" />
              <div className="space-y-4">
                <div className="w-12 h-12 bg-brand-orange rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-black text-xl tracking-tight leading-tight">
                  Unified Intelligence Hub
                </h3>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Consolidate multi-source pipelines into beautiful high-contrast dashboards designed for modern boards.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4 flex items-center justify-between text-[10px] font-mono font-bold text-brand-orange">
                <span>PREDICTA SYSTEMS</span>
                <span>v3.42 ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*Key Features Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight uppercase">
            Key Features of Our Consulting
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-lg mx-auto">
            High-performance analytics, bulletproof integrations, and custom BI deployments designed for enterprise agility.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {keyFeatures.map((feature, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-2xl hover:border-brand-orange/30 transition-all shadow-xs flex flex-col justify-between space-y-4 group">
              <div className="space-y-3">
                <div className="w-10 h-10 bg-[#F7F7F7] group-hover:bg-brand-orange/5 text-gray-700 group-hover:text-brand-orange rounded-xl flex items-center justify-center transition-colors">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-black text-sm text-[#1A1A1A] leading-tight group-hover:text-brand-orange transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
              <div className="text-[10px] font-bold text-brand-orange uppercase tracking-wider flex items-center space-x-1">
                <span>Predicta Service</span>
                <span>★</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us & Benefits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Why Choose Us */}
        <div className="bg-white border border-gray-100 p-8 rounded-2xl space-y-6">
          <div className="space-y-1">
            <h3 className="font-display font-black text-xl text-[#1A1A1A] uppercase tracking-tight">
              Why Choose Us?
            </h3>
            <p className="text-gray-400 text-xs font-medium">
              Our unique operating model ensures we deliver reliable value.
            </p>
          </div>
          <ul className="space-y-4">
            {whyChooseUs.map((item, i) => (
              <li key={i} className="flex items-center space-x-3 text-xs font-bold text-gray-700">
                <div className="w-5 h-5 bg-brand-orange/10 rounded-full flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-brand-orange" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div className="bg-[#1A1A1A] text-white p-8 rounded-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl" />
          <div className="space-y-1">
            <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">
              Benefits of Working With Us
            </h3>
            <p className="text-gray-400 text-xs font-medium">
              Partnering with a specialized BI firm drives true data efficiency.
            </p>
          </div>
          <ul className="space-y-3">
            {benefits.map((item, i) => (
              <li key={i} className="flex items-center space-x-3 text-xs font-bold text-gray-200">
                <div className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Industries We Support,What We Offer */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight uppercase">
            End-to-End Power BI Consulting Services
          </h2>
          <p className="text-gray-400 text-xs font-medium max-w-xl mx-auto">
            Our team works with organizations of all sizes, from startups establishing their first reporting systems to large enterprises modernizing legacy BI platforms. We offer comprehensive services that cover every step of the Power BI lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {industries.map((ind, i) => (
            <div key={i} className="bg-white border border-gray-100 p-5 rounded-2xl space-y-4 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${ind.color}`}>
                <ind.icon className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="font-sans font-black text-xs text-[#1A1A1A] leading-tight uppercase tracking-tight">
                  {ind.title}
                </h4>
                <ul className="space-y-1 text-[11px] text-gray-500 font-medium">
                  {ind.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <span className="text-brand-orange">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Technical Stack Expertise */}
      <div className="bg-white border border-gray-100 p-8 sm:p-12 rounded-3xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 text-left">
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#1A1A1A] uppercase tracking-tight">
              Our Technical Stack Expertise
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
              As your BI consulting partner, Predicta Analytics guides you through every stage of your BI journey from data preparation and integration to dashboard design and optimisation.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="brand-button text-white px-5 py-3 rounded text-xs font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none uppercase"
              >
                Talk to a BI Expert
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <ul className="space-y-3">
              {techStack.map((item, i) => (
                <li key={i} className="flex items-start space-x-2.5 text-xs text-gray-700 font-bold">
                  <span className="text-brand-orange font-bold shrink-0 mt-0.5">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/*Form Section */}
      <div id="expert-form" className="bg-[#111111] text-white p-8 sm:p-12 lg:p-16 rounded-3xl relative overflow-hidden border border-gray-800">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl" />
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-brand-orange text-[10px] font-mono tracking-widest font-black uppercase bg-brand-orange/20 px-3 py-1 rounded-full inline-block">
              BI EXPERT INTERACTION
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight">
              HAVE ANY QUESTIONS?
            </h2>
            <p className="text-gray-400 text-xs font-medium">
              Send us a ticket, and our senior database and dashboard architects will respond in under 4 hours.
            </p>
          </div>

          {submitted ? (
            <div className="bg-brand-orange/10 border border-brand-orange/20 rounded-2xl p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-brand-orange text-white rounded-full flex items-center justify-center mx-auto">
                <Send className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-xl text-white uppercase">Inquiry Received Successfully!</h3>
              <p className="text-xs text-gray-400 font-medium max-w-sm mx-auto leading-relaxed">
                Thank you, {firstName}. A Power BI & analytics systems architect is reviewing your specifications and will follow up shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-bold text-brand-orange hover:underline focus:outline-none"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full text-xs font-medium p-3.5 bg-white/5 border border-white/10 rounded-xl focus:border-brand-orange focus:outline-none text-white placeholder-gray-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full text-xs font-medium p-3.5 bg-white/5 border border-white/10 rounded-xl focus:border-brand-orange focus:outline-none text-white placeholder-gray-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full text-xs font-medium p-3.5 bg-white/5 border border-white/10 rounded-xl focus:border-brand-orange focus:outline-none text-white placeholder-gray-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email ID"
                    className="w-full text-xs font-medium p-3.5 bg-white/5 border border-white/10 rounded-xl focus:border-brand-orange focus:outline-none text-white placeholder-gray-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Area of Interest *</label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full text-xs font-medium p-3.5 bg-[#111111] border border-white/10 rounded-xl focus:border-brand-orange focus:outline-none text-white"
                >
                  <option value="Power BI">Power BI Dashboard Design</option>
                  <option value="Azure Data Factory">Azure Data Factory & Pipelines</option>
                  <option value="Azure Databricks">Azure Databricks Analytics</option>
                  <option value="Microsoft BI">Microsoft BI stack</option>
                  <option value="Microsoft Fabric">Microsoft Fabric Data Lake</option>
                  <option value="Consulting Strategy">Complimentary Business Consultation</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Comment or Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Comments or Message"
                  className="w-full text-xs font-medium p-3.5 bg-white/5 border border-white/10 rounded-xl focus:border-brand-orange focus:outline-none text-white placeholder-gray-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full brand-button text-white py-4 rounded text-xs uppercase tracking-wider font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
              >
                <span>{loading ? "Transmitting specs..." : "Submit Inquiry"}</span>
                <Send className="w-4 h-4" />
              </button>

            </form>
          )}
        </div>
      </div>

    </div>
  );
}
