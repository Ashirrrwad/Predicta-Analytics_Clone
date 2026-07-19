import { Mail, Phone, MapPin, Linkedin, Twitter, Github, ShieldCheck } from "lucide-react";

interface FooterProps {
  onPageChange: (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact") => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const handleLinkClick = (page: "home" | "products" | "pricing" | "services" | "consulting" | "contact") => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111111] text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-gray-800/60">
          
          {/* Brand & Description */}
          <div className="space-y-5 lg:col-span-5">
            <button
              onClick={() => handleLinkClick("home")}
              className="flex items-center space-x-2 text-left focus:outline-none"
            >
              <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-xs"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-lg tracking-tight text-white uppercase">
                  Predicta Analytics
                </span>
                <span className="text-[9px] font-mono tracking-widest text-brand-orange uppercase leading-none font-bold">
                  SaaS & Consulting
                </span>
              </div>
            </button>
            <p className="text-xs text-gray-400 leading-relaxed font-medium max-w-sm">
              Predicta Analytics – An advanced e-business analytics SaaS platform & BI consulting service provider.
            </p>
            {/* Social Icons Row */}
            <div className="flex items-center space-x-4 pt-1">
              <a href="#" aria-label="LinkedIn" className="hover:text-brand-orange transition-colors">
                <Linkedin className="w-4 h-4 text-gray-400 hover:text-brand-orange transition-colors" />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-brand-orange transition-colors">
                <Twitter className="w-4 h-4 text-gray-400 hover:text-brand-orange transition-colors" />
              </a>
              <a href="#" aria-label="GitHub" className="hover:text-brand-orange transition-colors">
                <Github className="w-4 h-4 text-gray-400 hover:text-brand-orange transition-colors" />
              </a>
            </div>
          </div>

          {/* CONTACT US */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider text-brand-orange">
              CONTACT US
            </h3>
            <div className="space-y-4 text-xs font-medium text-gray-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-200 text-[10px] font-mono uppercase tracking-wider">Head Office</p>
                  <p className="mt-0.5 leading-relaxed">Suite No-8, Shop C09-C11, HomeCo., Level 1/100 Overton Rd, Williams Landing, VIC 3027</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-200 text-[10px] font-mono uppercase tracking-wider">Development Centre</p>
                  <p className="mt-0.5 leading-relaxed">GN 38/5, Anaya Chambers, 8th Floor, GN Block, Sector V, Bidhannagar, Kolkata – 700091</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 pt-2.5 border-t border-gray-800/40">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <a href="tel:+610391338600" className="hover:text-brand-orange font-bold text-gray-200 transition-colors">
                  +61 039 133 8600
                </a>
              </div>
            </div>
          </div>

          {/*Quick Links */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider text-brand-orange">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <button
                  onClick={() => handleLinkClick("consulting")}
                  className="text-gray-400 hover:text-brand-orange transition-colors text-left cursor-pointer focus:outline-none"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("contact")}
                  className="text-gray-400 hover:text-brand-orange transition-colors text-left cursor-pointer focus:outline-none"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("consulting")}
                  className="text-gray-400 hover:text-brand-orange transition-colors text-left cursor-pointer focus:outline-none"
                >
                  Blogs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("pricing")}
                  className="text-gray-400 hover:text-brand-orange transition-colors text-left cursor-pointer focus:outline-none"
                >
                  Pricing
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* copyright and policy */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-medium gap-4">
          
          <div className="flex items-center space-x-6">
            <span className="font-bold text-gray-400 uppercase text-[9px] tracking-wider">Privacy & tos</span>
            <a href="#privacy" className="hover:text-brand-orange transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-brand-orange transition-colors">
              Terms of Service
            </a>
          </div>

          <p className="text-center sm:text-right font-mono text-gray-400">
            &copy; 2026 Predicta Analytics. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}
