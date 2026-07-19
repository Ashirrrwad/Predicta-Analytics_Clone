import { useState } from "react";
import { Share2, ArrowRight, CheckCircle2, Sparkles, Check, Instagram, Twitter, Linkedin, Heart, MessageSquare, Eye } from "lucide-react";
// @ts-ignore
import socialIllustration from "../assets/images/social_media_analytics_illustration_1784360060088.jpg";

interface Props {
  onOpenDemo: () => void;
}

export default function SocialMediaReportingView({ onOpenDemo }: Props) {
  const [activeNetwork, setActiveNetwork] = useState<"instagram" | "tiktok" | "linkedin">("instagram");

  const socialStats = {
    instagram: {
      followers: "128.4K",
      growth: "+12.4%",
      engagement: "5.82%",
      sentiment: "94.2% Positive",
      posts: [
        { title: "Product_Launch_Teaser", likes: "12.4K", comments: "840", reach: "94.5K" },
        { title: "Founder_Story_Video", likes: "18.1K", comments: "1.2K", reach: "148.0K" },
        { title: "Customer_Quote_Carousel", likes: "8.2K", comments: "390", reach: "72.4K" },
      ],
    },
    tiktok: {
      followers: "310.2K",
      growth: "+24.8%",
      engagement: "9.15%",
      sentiment: "96.5% Positive",
      posts: [
        { title: "Day_in_the_life_trend", likes: "45.2K", comments: "2.4K", reach: "320K" },
        { title: "Product_Unboxing_ASMR", likes: "58.0K", comments: "3.1K", reach: "410K" },
        { title: "Office_blooper_reel", likes: "29.4K", comments: "1.1K", reach: "195K" },
      ],
    },
    linkedin: {
      followers: "14.5K",
      growth: "+8.3%",
      engagement: "4.12%",
      sentiment: "92.1% Positive",
      posts: [
        { title: "Series_A_Announcement", likes: "1.8K", comments: "240", reach: "22K" },
        { title: "Hiring_Engineering_Managers", likes: "920", comments: "110", reach: "14K" },
        { title: "Why_Remote_First_Saves_Millions", likes: "2.4K", comments: "310", reach: "38K" },
      ],
    },
  };

  const activeStats = socialStats[activeNetwork];

  const smartSoftwareFeatures = [
    {
      title: "Automatically pulls data",
      desc: "Automatically pulls data from all your ad platforms",
    },
    {
      title: "Centralized Performance",
      desc: "Centralized dashboard for easy performance tracking",
    },
    {
      title: "Real-time Update",
      desc: "Real-time updates keep your metrics always current",
    },
    {
      title: "Schedule",
      desc: "Schedule reports to save time and stay informed",
    },
  ];

  const instagramInsights = [
    "Follower growth trends",
    "Post-level engagement rates",
    "Stories performance",
    "Hashtag reach and efficiency",
    "Optimal posting times",
  ];

  const customizableReportingBullets = [
    "Generate cross-platform reports",
    "Export data in PDF, Excel, or live dashboards",
    "Track conversions from social traffic",
    "Automate scheduled reporting",
    "Visualize KPIs and trends",
  ];

  const whyChooseBullets = [
    "API integrations with Meta, LinkedIn, X, TikTok, and more",
    "AI-powered post and audience insights",
    "GDPR-compliant data collection",
    "Scalable for agencies and in-house teams",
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
                <Share2 className="w-3.5 h-3.5 text-brand-orange" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand-orange">
                  SOCIAL METRICS
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] tracking-tight leading-tight">
                Social Media <br />
                <span className="text-brand-orange">For Every Channel</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
                Advanced Social Media Analysis Tools: Predicta’s social media analysis tools go beyond Instagram. Our platform supports in-depth tracking across: Analyze audience behavior, monitor competitor performance, and measure brand sentiment. With AI-powered sentiment analysis and engagement scoring, you’ll always stay ahead of the social curve.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenDemo}
                  className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-6 py-3 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-4 border-l border-gray-200 pl-4 py-1">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono font-extrabold text-gray-800 uppercase tracking-widest">
                      CROSS-CHANNEL
                    </span>
                    <span className="block text-[9px] font-medium text-gray-400">
                      Unified Social Tracking
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <img 
                  src={socialIllustration} 
                  alt="Social Media Engagement Analytics Illustration" 
                  className="w-full h-auto rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-2xl blur-xl" />
                <div className="relative bg-white rounded-2xl p-5 border border-gray-150 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                      <span className="text-xs font-mono font-bold text-gray-400">SOCIAL_ENGAGEMENT // AUDIT</span>
                    </div>
                    <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px]">
                      <button
                        onClick={() => setActiveNetwork("instagram")}
                        className={`px-3 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeNetwork === "instagram" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        Instagram
                      </button>
                      <button
                        onClick={() => setActiveNetwork("tiktok")}
                        className={`px-3 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeNetwork === "tiktok" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        TikTok
                      </button>
                      <button
                        onClick={() => setActiveNetwork("linkedin")}
                        className={`px-3 py-1 font-bold rounded-md cursor-pointer transition-all ${
                          activeNetwork === "linkedin" ? "bg-white text-gray-900 shadow-xs" : "text-gray-400 hover:text-gray-700"
                        }`}
                      >
                        LinkedIn
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">Followers</p>
                      <p className="text-xs font-black text-gray-800 mt-0.5">{activeStats.followers}</p>
                    </div>
                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">Growth</p>
                      <p className="text-xs font-black text-emerald-600 mt-0.5">{activeStats.growth}</p>
                    </div>
                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">Engagement</p>
                      <p className="text-xs font-black text-brand-orange mt-0.5">{activeStats.engagement}</p>
                    </div>
                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <p className="text-[8px] text-gray-400 font-bold uppercase font-mono">Sentiment</p>
                      <p className="text-[10px] font-black text-indigo-600 mt-0.5 truncate">{activeStats.sentiment}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] text-gray-400 font-bold uppercase font-mono tracking-wider">Top Performing Posts</p>
                    <div className="space-y-1.5 text-xs">
                      {activeStats.posts.map((post, i) => (
                        <div key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg text-gray-700">
                          <span className="font-semibold truncate max-w-[180px]">{post.title}</span>
                          <div className="flex space-x-3 text-[10px] font-mono text-gray-500">
                            <span className="flex items-center"><Heart className="w-3 h-3 text-red-500 mr-0.5" />{post.likes}</span>
                            <span className="flex items-center"><MessageSquare className="w-3 h-3 text-blue-500 mr-0.5" />{post.comments}</span>
                            <span className="flex items-center"><Eye className="w-3 h-3 text-purple-500 mr-0.5" />{post.reach}</span>
                          </div>
                        </div>
                      ))}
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
              Smart Social Media Reporting Software to Showcase Results
            </h2>
            <div className="w-12 h-1 bg-brand-orange mx-auto rounded-full" />
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              With our fully automated social reports, you’ll spend less time formatting and more time optimizing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {smartSoftwareFeatures.map((feat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-150 hover:border-brand-orange/20 hover:shadow-md transition-all duration-300">
                <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs mb-4 font-mono">
                  ✓
                </div>
                <h4 className="font-sans font-bold text-xs text-[#1A1A1A] uppercase tracking-wider mb-1 font-mono">{feat.title}</h4>
                <p className="text-[11px] text-gray-500 leading-relaxed font-medium">{feat.desc}</p>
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
                INTELLIGENT INSIGHTS
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight leading-tight">
                Social Media Analytics Tool <br />
                <span className="text-brand-orange">Smarter Social Performance</span>
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                Whether you’re tracking campaign performance on Instagram or comparing multi-channel engagement metrics, our solutions go beyond vanity metrics to deliver real, actionable outcomes. From audience analysis to competitive benchmarking, our platform empowers you to make data-driven marketing decisions with confidence.
              </p>
              <button
                onClick={onOpenDemo}
                className="bg-[#1A1A1A] text-white hover:bg-black font-bold px-5 py-2.5 rounded-lg text-xs transition-all inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Know More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-6 bg-brand-gray/20 rounded-3xl p-6 sm:p-8 border border-gray-100 space-y-6">
              <div>
                <h3 className="font-sans font-extrabold text-base text-[#1A1A1A] mb-2">
                  SMA / Built for Precision and Clarity / Social Media Analytics Tools
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  We help marketers uncover what content drives the highest ROI and when to publish for maximum visibility. Instagram is a vital platform for brand engagement, but analyzing its data requires more than just likes and follows. Our Instagram analytics tools provide deep insights into:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {instagramInsights.map((bullet, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5">
                    <div className="bg-brand-orange/10 text-brand-orange p-0.5 rounded mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs text-gray-700 font-semibold">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-gray/20 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-gray-150 space-y-6 shadow-sm">
              <h3 className="font-display font-black text-xl text-[#1A1A1A]">
                Smart Social Media Reporting Software to Showcase Results
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Create stunning reports in minutes with our customizable social media reporting software. Whether you’re presenting to internal teams or clients, our drag-and-drop interface and real-time data integration help you: Make your reports not only informative but also visually compelling and insight-rich.
              </p>
              <div className="space-y-3">
                {customizableReportingBullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5">
                    <div className="bg-orange-50 text-brand-orange p-1 rounded-full mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-xs text-gray-700 font-semibold">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose */}
            <div className="lg:col-span-6 space-y-6 justify-center flex flex-col">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-2.5 py-1 rounded-md self-start">
                THE PREDICTA DIFFERENCE
              </span>
              <h3 className="font-display font-black text-2xl text-[#1A1A1A]">
                Why Choose Our Social Media Analytics?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                At Predicta Analytics, we blend deep expertise in data science with hands-on marketing experience to deliver the most powerful social media analytics tools on the market.
              </p>
              <div className="space-y-3">
                {whyChooseBullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5">
                    <div className="w-2 h-2 rounded-full bg-brand-orange" />
                    <span className="text-xs text-gray-700 font-bold">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <Sparkles className="w-8 h-8 text-brand-orange mx-auto animate-pulse" />
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl max-w-2xl mx-auto tracking-tight">
            Start Unlocking Social Value with Predicta Today
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
            Stop guessing and start knowing. With Predicta Analytics, social media analytics tools, you’ll gain clarity on what works, what doesn’t, and how to win in the social media landscape. Get in touch today to see our social media reporting software in action and transform your social strategy with data.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenDemo}
              className="bg-brand-orange text-white hover:bg-brand-orange/90 font-bold px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Know More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
