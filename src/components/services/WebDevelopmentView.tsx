import React, { useState } from "react";
import { ArrowRight, Globe, Laptop, Smartphone, Rocket, Settings, Star, Layers, Code, HeartHandshake, Eye, CheckCircle } from "lucide-react";

interface WebDevelopmentViewProps {
  onOpenDemo: () => void;
}

export default function WebDevelopmentView({ onOpenDemo }: WebDevelopmentViewProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    interest: "Custom Website Development",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.email) {
      setIsSubmitted(true);
      localStorage.setItem("predicta_web_dev_lead", JSON.stringify(formData));
    }
  };

  const faqItems = [
    {
      q: "How long does it take to design and build a website?",
      a: "Typically, a custom-designed, high-performance website takes between 4 to 8 weeks from scoping to launch, depending on complexity, page count, and integration requirements."
    },
    {
      q: "Will my website be SEO-friendly?",
      a: "Yes. Technical SEO is baked into our core build process. We configure clean site hierarchies, semantic HTML structure, schema markup, and optimize Core Web Vitals from day one."
    },
    {
      q: "Do you build custom WordPress themes or use page builders?",
      a: "We design and build bespoke custom themes tailored specifically to your branding and lightweight speed parameters. We do not use bloated multi-purpose themes that slow down load speeds."
    },
    {
      q: "Do I own the full website code and assets?",
      a: "Absolutely. Once the project is completed and handed over, you own 100% of the code, content, designs, and database assets with no hidden lock-in licensing terms."
    }
  ];

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="animate-in fade-in duration-300">
      
      <section className="relative bg-white pt-20 pb-20 border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="absolute top-12 left-10 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-brand-orange font-bold tracking-[0.2em] text-[10px] uppercase bg-brand-orange/10 px-3.5 py-1 rounded-full inline-block border border-brand-orange/15 animate-pulse duration-[3000ms]">
              WHO WE ARE
            </span>
            <p className="text-gray-800 text-xs sm:text-sm max-w-xl mx-auto font-bold leading-relaxed">
              We design and develop websites that combine speed, usability, and technical excellence to help your business succeed online
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-none pt-2">
              Websites Designed to <span className="text-brand-orange">Grow Your Business</span>
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto font-medium leading-relaxed">
              Every website we design and build is treated as a business asset designed to attract the right visitors, communicate clearly, and convert them into enquiries, purchases, or sign-ups. Our in-house team handles everything – design, development, SEO setup, and post-launch optimisation so nothing falls through the gaps between vendors, and you always know who to call.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={onOpenDemo}
                className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Request Web Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
            
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-150 relative overflow-hidden">
              <span className="text-[9px] font-mono font-bold tracking-widest text-brand-orange bg-brand-orange/5 px-2 py-0.5 rounded uppercase block w-max mb-4">
                RESPONSIVE
              </span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2">Responsive Web Design</h3>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                One design that performs across every device. Not squeezed or scaled – genuinely designed for each screen size.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-150 relative overflow-hidden">
              <span className="text-[9px] font-mono font-bold tracking-widest text-brand-orange bg-brand-orange/5 px-2 py-0.5 rounded uppercase block w-max mb-4">
                TAILORED
              </span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2">Built Around Your Brand</h3>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Built to reflect your brand, not borrow from a template. Visual identity, typography, and colour all consistent, all deliberate.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-150 relative overflow-hidden">
              <span className="text-[9px] font-mono font-bold tracking-widest text-brand-orange bg-brand-orange/5 px-2 py-0.5 rounded uppercase block w-max mb-4">
                ACTION-ORIENTED
              </span>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-2">Designed to Drive Action</h3>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Layouts built around what your visitor does, not just what they see. Every click path, CTA position, and content block is placed to move people toward action.
              </p>
            </div>

          </div>

          <div className="text-center mt-12">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/95 font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-brand-orange/15 focus:outline-none cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Ready to turn your vision into reality</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-mono font-extrabold tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full uppercase">
              WHAT WE BUILD
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A]">
              Web Development That Covers Every Stage
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              From your first website to a full custom platform, we work across the full stack, front to back.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange">
                  <Code className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Custom Website Development</h3>
                <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                  When templates can’t meet your business needs, we build from the ground up. Custom-designed, scalable, and tailored to your processes, brand, and goals. No bloated themes. No limitations. Just a website built for your business.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange">
                  <Laptop className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Responsive Web Design</h3>
                <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                  We design mobile-first websites that deliver a seamless experience across desktop, tablet, and mobile devices. Built for performance. Tested for every screen size to assure maximum engagement.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">E-Commerce Development</h3>
                <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                  We build fast, user-friendly online stores designed to increase sales and support business growth. From Shopify and WooCommerce to fully custom solutions, we choose the platform that best fits your needs. <span className="text-brand-orange font-bold font-mono">Shopify · WooCommerce · Custom Builds</span>
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">WordPress Development</h3>
                <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                  Custom-built WordPress websites designed for speed, security, and easy content management. SEO-friendly from the ground up, giving you the flexibility of WordPress with the quality of a bespoke build. Easy for your team. Powerful for your business.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange">
                  <Settings className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Website Maintenance & Support</h3>
                <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                  We provide ongoing website support, security updates, backups, and performance monitoring to keep your site running smoothly and securely. Reliable support when you need it most. We aim for sub-2-second load times on every project.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-brand-orange">
                  <Rocket className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">SEO & Performance Optimization</h3>
                <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                  Fast, SEO-ready websites built for visibility, speed, and long-term growth. We optimise technical SEO, site structure, and performance from the ground up. Built for search engines. Designed for users. Reliable support when you need it most. We aim for sub-2-second load times on every project.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded">
              OUR WORKFLOW
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              A Clear Process. Every Step Visible.
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              Transparent communication, clear timelines, and complete visibility from start to finish.
            </p>
          </div>

          <div className="space-y-12 max-w-5xl mx-auto">
            
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-start gap-6 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-150">
              <div className="w-12 h-12 bg-[#1A1A1A] text-white rounded-xl flex items-center justify-center text-sm font-bold font-mono shrink-0">
                01
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Discovery & Scoping</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Before we open a design tool or write a line of code, we sit down with you or jump on a call to understand your business, your audience, your goals, and your constraints. We ask uncomfortable questions. The answers shape everything.
                </p>
                <div className="pt-2 text-[11px] font-bold text-brand-orange font-mono">
                  YOU GET: A clear project brief, timeline, and fixed-price quote. No vague estimates.
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row items-start gap-6 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-150">
              <div className="w-12 h-12 bg-[#1A1A1A] text-white rounded-xl flex items-center justify-center text-sm font-bold font-mono shrink-0">
                02
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Strategy & Architecture</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  We plan the site structure, user flows, and technical architecture before any visual work begins. This is where we decide what pages are needed, how users navigate, and what conversion points matter most. Getting this right saves weeks of rework later.
                </p>
                <div className="pt-2 text-[11px] font-bold text-brand-orange font-mono">
                  YOU GET: A sitemap, user flow diagram, and content plan.
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-start gap-6 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-150">
              <div className="w-12 h-12 bg-[#1A1A1A] text-white rounded-xl flex items-center justify-center text-sm font-bold font-mono shrink-0">
                03
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Design & Prototyping</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  We design in the open. You see concept designs early, not after three weeks of silence. Feedback is built into the process, not squeezed in at the end. We work in iterative rounds so revisions are fast and nothing comes as a surprise.
                </p>
                <div className="pt-2 text-[11px] font-bold text-brand-orange font-mono">
                  YOU GET: Visual mockups, mobile views, and a clickable prototype for review.
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row items-start gap-6 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-150">
              <div className="w-12 h-12 bg-[#1A1A1A] text-white rounded-xl flex items-center justify-center text-sm font-bold font-mono shrink-0">
                04
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Development & Build</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  This is where we write the code. Clean, commented, and structured for longevity, not just for launch day. We use modern, open-source technologies including HTML5, CSS3, JavaScript, PHP, Laravel, WordPress, Shopify, and WooCommerce. No vendor lock-in. No proprietary systems that hold your site hostage.
                </p>
                <div className="pt-2 text-[11px] font-bold text-brand-orange font-mono">
                  YOU GET: A fast, secure, production-ready website.
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col md:flex-row items-start gap-6 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-150">
              <div className="w-12 h-12 bg-[#1A1A1A] text-white rounded-xl flex items-center justify-center text-sm font-bold font-mono shrink-0">
                05
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Testing & QA</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Every page. Every device. Every browser. We run full QA before you see the staging site, catching issues before they reach you, not after. Load speed, form submissions, broken links, mobile rendering, accessibility all checked and signed off.
                </p>
                <div className="pt-2 text-[11px] font-bold text-brand-orange font-mono">
                  YOU GET: A staging environment to review before anything goes live.
                </div>
              </div>
            </div>

            {/* Step 6 */}
            <div className="flex flex-col md:flex-row items-start gap-6 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-150">
              <div className="w-12 h-12 bg-[#1A1A1A] text-white rounded-xl flex items-center justify-center text-sm font-bold font-mono shrink-0">
                06
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-[#1A1A1A]">Launch & Handover</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  We handle deployment, DNS migration, SSL configuration, and go-live checks. You get full access to all accounts, credentials, and code. We also set up Google Analytics, Search Console, and basic conversion tracking so you can measure performance from day one.
                </p>
                <div className="pt-2 text-[11px] font-bold text-brand-orange font-mono">
                  YOU GET: Full ownership. Training session. 30-day post-launch support included.
                </div>
              </div>
            </div>

          </div>

          <div className="text-center mt-12">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/95 font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-brand-orange/15 focus:outline-none cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Get Started Today</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded">
              PRACTICAL DIFFERENCES
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              We Could List Adjectives. Here’s What Actually Matters
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              Every agency claims to be experienced and results focused. We prefer to show the practical differences that make our work more effective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-150 flex flex-col items-start">
              <div className="text-brand-orange font-display font-black text-3xl mb-3">01</div>
              <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">You Talk to the People Building Your Site</h4>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Work directly with the team designing and developing your website. No unnecessary account management layers, just clear communication, practical advice, and expert support.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 flex flex-col items-start">
              <div className="text-brand-orange font-display font-black text-3xl mb-3">02</div>
              <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">We Target Sub 2 Second Load Times</h4>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                A fast website improves organic rankings, keeps visitors engaged, and helps drive conversions. We build every project utilizing Core Web Vitals best practices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 flex flex-col items-start">
              <div className="text-brand-orange font-display font-black text-3xl mb-3">03</div>
              <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">We Set Up Tracking Before Launch</h4>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Your website should collect valuable data from day one. We configure essential analytics, search monitoring, and conversion tracking before going live.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 flex flex-col items-start">
              <div className="text-brand-orange font-display font-black text-3xl mb-3">04</div>
              <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">We Don't Disappear After Launch Day</h4>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Your website needs ongoing care to stay secure, updated, and performing at its best. We provide reliable support, fast response times, and expert assistance post-handover.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 flex flex-col items-start">
              <div className="text-brand-orange font-display font-black text-3xl mb-3">05</div>
              <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">Your Code, Your Data, Your IP. Always</h4>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                We build with transparency. When your website is delivered, you receive full access to your code, data, and intellectual property with no hidden ongoing license fees.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150 flex flex-col items-start">
              <div className="text-brand-orange font-display font-black text-3xl mb-3">06</div>
              <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">Built to Rank. Technical SEO Included</h4>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                A great website should be easy to locate. We build technical SEO into every project with clean site structure, semantic markup, and search-friendly code settings.
              </p>
            </div>

          </div>

        </div>
      </section>

      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2.5 py-1 rounded">
              FAQ
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              Have doubts about custom web developments? We have clear operational answers.
            </p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {faqItems.map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl border border-gray-150 overflow-hidden">
                <button
                  onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                  className="w-full text-left p-5 font-bold text-xs sm:text-sm text-[#1A1A1A] hover:text-brand-orange transition-colors flex items-center justify-between cursor-pointer focus:outline-none"
                >
                  <span>{item.q}</span>
                  <span className="text-lg text-brand-orange shrink-0 ml-4">
                    {openFaqIdx === idx ? "−" : "+"}
                  </span>
                </button>
                {openFaqIdx === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-gray-500 leading-relaxed border-t border-gray-200/50 font-medium">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-3xl border border-gray-150 p-8 sm:p-12 shadow-sm space-y-8">
            <div className="text-center space-y-2">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1A1A]">
                Let’s Build a Website That Grows Your Business
              </h2>
              <p className="text-xs text-gray-400 font-semibold max-w-lg mx-auto">
                We create fast, responsive, and user-friendly digital solutions tailored to your business goals.
              </p>
            </div>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="First name"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Last name"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone number"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Your Email ID"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                    Area of Interest *
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A]"
                  >
                    <option value="Custom Website Development">Custom Website Development</option>
                    <option value="Responsive Web Design">Responsive Web Design</option>
                    <option value="E-Commerce Development">E-Commerce Development</option>
                    <option value="WordPress Development">WordPress Development</option>
                    <option value="Website Maintenance">Website Maintenance</option>
                    <option value="SEO & Performance Optimization">SEO & Performance Optimization</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">
                    Comment or Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Comments or Message"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-all text-[#1A1A1A] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-orange text-white hover:bg-brand-orange/95 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-brand-orange/10"
                >
                  <span>Submit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center space-y-3 animate-in zoom-in duration-300">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-display font-black text-lg text-emerald-900">Message Received!</h3>
                <p className="text-xs text-emerald-700 leading-relaxed font-semibold max-w-md mx-auto">
                  Thank you, <span className="font-black">{formData.firstName}</span>. Our in-house design and technical team has received your website development request and will get back to you in under 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs text-emerald-600 font-bold underline hover:text-emerald-800 focus:outline-none pt-4 block mx-auto"
                >
                  Submit another request
                </button>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
