import { useState, useEffect } from "react";
import { ChevronDown, Phone, ArrowRight, Menu, X, BarChart3, ShoppingBag, DollarSign, Briefcase, Mail, Search, Globe } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact", subProduct?: string) => void;
  onOpenDemo: () => void;
}

export default function Navbar({ currentPage, onPageChange, onOpenDemo }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact") => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProductClick = (subProduct: string) => {
    onPageChange("products", subProduct);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleServiceClick = (subService: string) => {
    onPageChange("services", subService);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleConsultingClick = (subConsulting: string) => {
    onPageChange("consulting", subConsulting);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleDropdownLinkClick = (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact", elementId?: string) => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    if (elementId) {
      setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navItems: { id: "home" | "products" | "pricing" | "services" | "consulting" | "contact"; label: string; hasDropdown?: boolean }[] = [
    { id: "home", label: "Home" },
    { id: "products", label: "Products", hasDropdown: true },
    { id: "pricing", label: "Pricing" },
    { id: "services", label: "Services", hasDropdown: true },
    { id: "consulting", label: "Consulting", hasDropdown: true },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-gray-100"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleLinkClick("home")}
            className="flex items-center space-x-2 group cursor-pointer text-left focus:outline-none"
          >
            <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center group-hover:scale-105 transition-transform">
              <div className="w-4 h-4 bg-white rounded-xs"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight text-[#1A1A1A] group-hover:text-brand-orange transition-colors">
                PREDICTA
              </span>
              <span className="text-[9px] font-mono tracking-widest text-brand-orange uppercase leading-none font-bold">
                Analytics
              </span>
            </div>
          </button>

          {/*  Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-4">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              
              if (!item.hasDropdown) {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleLinkClick(item.id)}
                    className={`px-3 py-2 font-sans font-bold text-sm rounded-lg transition-all cursor-pointer focus:outline-none ${
                      isActive
                        ? "text-brand-orange bg-brand-orange/5"
                        : "text-gray-600 hover:text-brand-orange hover:bg-gray-50/50"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center space-x-1 px-3 py-2 font-sans font-bold text-sm rounded-lg transition-all cursor-pointer focus:outline-none ${
                      isActive || activeDropdown === item.id
                        ? "text-brand-orange bg-brand-orange/5"
                        : "text-gray-600 hover:text-brand-orange hover:bg-gray-50/50"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-4 h-4 opacity-50 transition-transform duration-200 group-hover:rotate-180" />
                  </button>

                  {activeDropdown === item.id && item.id === "products" && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full flex space-x-3 mt-1.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                      
                      {/* Card 1: Digital Marketing */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[260px] space-y-4 text-left flex flex-col justify-between">
                        <div>
                          <button
                            onClick={() => handleProductClick("digital-marketing")}
                            className="font-sans font-black text-sm text-brand-orange hover:opacity-80 transition-opacity flex items-center justify-between w-full cursor-pointer focus:outline-none tracking-tight"
                          >
                            <span>Digital Marketing</span>
                            <span>&gt;</span>
                          </button>
                          <div className="h-px bg-gray-100 my-3" />
                          <ul className="space-y-4">
                            <li>
                              <button
                                onClick={() => handleProductClick("ecommerce")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>E-Commerce Analytics</span>
                              </button>
                            </li>
                            <li>
                              <button
                                onClick={() => handleProductClick("finance")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>Financial Analytics</span>
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Card 2: SEO Reporting */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[260px] space-y-4 text-left flex flex-col justify-between">
                        <div>
                          <button
                            onClick={() => handleProductClick("seo-reporting")}
                            className="font-sans font-black text-sm text-brand-orange hover:opacity-80 transition-opacity flex items-center justify-between w-full cursor-pointer focus:outline-none tracking-tight"
                          >
                            <span>SEO Reporting</span>
                            <span>&gt;</span>
                          </button>
                          <div className="h-px bg-gray-100 my-3" />
                          <ul className="space-y-4">
                            <li>
                              <button
                                onClick={() => handleProductClick("ppc")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>PPC Reporting</span>
                              </button>
                            </li>
                            <li>
                              <button
                                onClick={() => handleProductClick("social")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>Social Media Reporting</span>
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Card 3: White Label SEO */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[230px] flex items-center text-left">
                        <button
                          onClick={() => handleProductClick("white-label")}
                          className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none w-full"
                        >
                          <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                          <span>White Label SEO</span>
                        </button>
                      </div>

                    </div>
                  )}

                  {activeDropdown === item.id && item.id === "services" && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full flex space-x-3 mt-1.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                      
                      {/* Card 1: Managed BI Services */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[260px] space-y-4 text-left flex flex-col justify-between">
                        <div>
                          <button
                            onClick={() => handleServiceClick("managed-bi")}
                            className="font-sans font-black text-sm text-brand-orange hover:opacity-80 transition-opacity flex items-center justify-between w-full cursor-pointer focus:outline-none tracking-tight"
                          >
                            <span>Managed BI Services</span>
                            <span>&gt;</span>
                          </button>
                          <div className="h-px bg-gray-100 my-3" />
                          <ul className="space-y-4">
                            <li>
                              <button
                                onClick={() => handleServiceClick("web-development")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>Website Development</span>
                              </button>
                            </li>
                            <li>
                              <button
                                onClick={() => handleServiceClick("web-maintenance")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>Website Maintenance</span>
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Card 2: BI Operations */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[260px] space-y-4 text-left flex flex-col justify-between">
                        <div>
                          <button
                            onClick={() => handleServiceClick("data-load-monitoring")}
                            className="font-sans font-black text-sm text-brand-orange hover:opacity-80 transition-opacity flex items-center justify-between w-full cursor-pointer focus:outline-none tracking-tight"
                          >
                            <span>BI Operations</span>
                            <span>&gt;</span>
                          </button>
                          <div className="h-px bg-gray-100 my-3" />
                          <ul className="space-y-4">
                            <li>
                              <button
                                onClick={() => handleServiceClick("data-load-monitoring")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>Data Load Monitoring</span>
                              </button>
                            </li>
                            <li>
                              <button
                                onClick={() => handleServiceClick("bi-helpdesk")}
                                className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                                <span>BI Helpdesk & BAU</span>
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Card 3: Power BI Managed */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[230px] flex items-center text-left">
                        <button
                          onClick={() => handleServiceClick("power-bi")}
                          className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none w-full"
                        >
                          <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                          <span>Power BI Managed</span>
                        </button>
                      </div>

                    </div>
                  )}

                  {activeDropdown === item.id && item.id === "consulting" && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full flex space-x-3 mt-1.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                      
                      {/* Card 1: BI Consulting */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[200px] flex items-center justify-between text-left">
                        <button
                          onClick={() => handleConsultingClick("bi-consulting")}
                          className="font-sans font-black text-sm text-brand-orange hover:opacity-80 transition-opacity flex items-center justify-between w-full cursor-pointer focus:outline-none tracking-tight"
                        >
                          <span>BI-Consulting</span>
                          <span className="text-brand-orange ml-2">&gt;</span>
                        </button>
                      </div>

                      {/* Card 2: Sub-pages list */}
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-[240px] text-left flex flex-col justify-center">
                        <ul className="space-y-3">
                          <li>
                            <button
                              onClick={() => handleConsultingClick("azure-data-factory")}
                              className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                            >
                              <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                              <span>Azure Data Factory</span>
                            </button>
                          </li>
                          <li>
                            <button
                              onClick={() => handleConsultingClick("azure-databricks")}
                              className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                            >
                              <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                              <span>Azure Databricks</span>
                            </button>
                          </li>
                          <li>
                            <button
                              onClick={() => handleConsultingClick("microsoft-bi")}
                              className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                            >
                              <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                              <span>Microsoft BI</span>
                            </button>
                          </li>
                          <li>
                            <button
                              onClick={() => handleConsultingClick("microsoft-fabric")}
                              className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                            >
                              <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                              <span>Microsoft Fabric</span>
                            </button>
                          </li>
                          <li>
                            <button
                              onClick={() => handleConsultingClick("power-bi")}
                              className="text-left font-sans font-bold text-[13px] text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
                            >
                              <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                              <span>Power BI</span>
                            </button>
                          </li>
                        </ul>
                      </div>

                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center space-x-6">
            <a href="tel:+610391338600" className="hidden md:flex items-center space-x-1.5 text-gray-500 hover:text-brand-orange transition-colors font-bold text-sm">
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>+61 039 133 8600</span>
            </a>
            <button
              onClick={onOpenDemo}
              className="brand-button text-white px-5 py-2.5 rounded text-xs sm:text-sm font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer focus:outline-none"
            >
              Get Started
            </button>
          </div>

          <div className="lg:hidden flex items-center space-x-2">
            <a href="tel:+610391338600" className="p-2 text-gray-700 hover:text-brand-orange transition-colors">
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-800 hover:text-brand-orange hover:bg-gray-100 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-white z-40 overflow-y-auto border-t border-gray-100 flex flex-col p-6 space-y-6 animate-in slide-in-from-right duration-200">
          
          <div className="space-y-4">
            {navItems.map((item) => (
              <div key={item.id}>
                <button
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-left block font-sans font-black text-base py-1.5 border-b border-gray-50/50 ${
                    currentPage === item.id ? "text-brand-orange" : "text-gray-800 hover:text-brand-orange"
                  }`}
                >
                  {item.label}
                </button>
                 {item.id === "products" && (
                  <div className="grid grid-cols-1 gap-2 pl-3 pt-2 text-xs text-gray-600">
                    <button
                      onClick={() => handleProductClick("digital-marketing")}
                      className="text-left py-1 font-black text-brand-orange uppercase tracking-wider text-[10px] cursor-pointer"
                    >
                      ★ Digital Marketing
                    </button>
                    <button onClick={() => handleProductClick("ecommerce")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• E-Commerce Analytics</button>
                    <button onClick={() => handleProductClick("finance")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Financial Analytics</button>
                    
                    <button
                      onClick={() => handleProductClick("seo-reporting")}
                      className="text-left py-1 pl-2 font-bold text-gray-800 uppercase tracking-wider text-[10px] mt-2 border-l border-gray-200 cursor-pointer flex items-center space-x-1"
                    >
                      <span>★ SEO Reporting</span>
                    </button>
                    <button onClick={() => handleProductClick("ppc")} className="text-left py-1 pl-5 hover:text-brand-orange cursor-pointer font-medium text-xs">• PPC Reporting</button>
                    <button onClick={() => handleProductClick("social")} className="text-left py-1 pl-5 hover:text-brand-orange cursor-pointer font-medium text-xs">• Social Media Reporting</button>
                    <button onClick={() => handleProductClick("white-label")} className="text-left py-1 pl-5 hover:text-brand-orange cursor-pointer font-black text-xs text-brand-orange">• White Label SEO</button>
                  </div>
                )}
                {item.id === "services" && (
                  <div className="grid grid-cols-1 gap-2 pl-3 pt-2 text-xs text-gray-600">
                    <button
                      onClick={() => handleServiceClick("managed-bi")}
                      className="text-left py-1 font-black text-brand-orange uppercase tracking-wider text-[10px] cursor-pointer"
                    >
                      ★ Managed BI Services
                    </button>
                    <button onClick={() => handleServiceClick("web-development")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Website Development</button>
                    <button onClick={() => handleServiceClick("web-maintenance")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Website Maintenance</button>
                    
                    <button
                      onClick={() => handleServiceClick("data-load-monitoring")}
                      className="text-left py-1 pl-2 font-bold text-gray-800 uppercase tracking-wider text-[10px] mt-2 border-l border-gray-200 cursor-pointer flex items-center space-x-1"
                    >
                      <span>★ BI Operations</span>
                    </button>
                    <button onClick={() => handleServiceClick("data-load-monitoring")} className="text-left py-1 pl-5 hover:text-brand-orange cursor-pointer font-medium text-xs">• Data Load Monitoring</button>
                    <button onClick={() => handleServiceClick("bi-helpdesk")} className="text-left py-1 pl-5 hover:text-brand-orange cursor-pointer font-medium text-xs">• BI Helpdesk & BAU Support</button>
                    <button onClick={() => handleServiceClick("power-bi")} className="text-left py-1 pl-5 hover:text-brand-orange cursor-pointer font-black text-xs text-brand-orange">• Power BI Managed</button>
                  </div>
                )}
                {item.id === "consulting" && (
                  <div className="grid grid-cols-1 gap-2 pl-3 pt-2 text-xs text-gray-600">
                    <button
                      onClick={() => handleConsultingClick("bi-consulting")}
                      className="text-left py-1 font-black text-brand-orange uppercase tracking-wider text-[10px] cursor-pointer"
                    >
                      ★ BI Consulting
                    </button>
                    <button onClick={() => handleConsultingClick("azure-data-factory")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Azure Data Factory</button>
                    <button onClick={() => handleConsultingClick("azure-databricks")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Azure Databricks</button>
                    <button onClick={() => handleConsultingClick("microsoft-bi")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Microsoft BI</button>
                    <button onClick={() => handleConsultingClick("microsoft-fabric")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Microsoft Fabric</button>
                    <button onClick={() => handleConsultingClick("power-bi")} className="text-left py-1 pl-3 hover:text-brand-orange cursor-pointer font-medium text-xs">• Power BI</button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-100 space-y-4">
            <a href="tel:+610391338600" className="flex items-center space-x-2 text-gray-700 font-bold text-sm">
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>+61 039 133 8600</span>
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full brand-button text-white py-3 rounded text-sm font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </nav>
  );
}
