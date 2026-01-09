import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, Zap, Bot, TrendingUp, CheckCircle, ArrowRight, Menu, X, Instagram, MessageCircle } from 'lucide-react';

export default function AIAgencyWebsite() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "WhatsApp AI Chatbots",
      description: "Intelligent conversational agents that engage leads 24/7, qualify prospects, and boost conversion rates on WhatsApp.",
      features: ["24/7 Lead Engagement", "Auto-Qualification", "Multi-language Support", "CRM Integration"]
    },
    {
      icon: <Instagram className="w-8 h-8" />,
      title: "Instagram AI Assistants",
      description: "Deploy smart chatbots on Instagram DMs to capture, nurture, and convert social media leads automatically.",
      features: ["DM Automation", "Lead Capture", "Product Recommendations", "Sales Funnel Integration"]
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "AI Voice Callers",
      description: "Advanced AI voice agents that make outbound calls, qualify leads, book appointments, and drive revenue growth.",
      features: ["Natural Conversations", "Appointment Scheduling", "Lead Scoring", "Real-time Analytics"]
    }
  ];

  const additionalServices = [
    { icon: <Bot />, title: "Custom AI Workflows", desc: "Tailored automation solutions for your unique business processes" },
    { icon: <Zap />, title: "Process Optimization", desc: "Streamline operations with intelligent automation systems" },
    { icon: <TrendingUp />, title: "AI Integration", desc: "Seamlessly integrate AI into your existing tech stack" }
  ];

  const stats = [
    { value: "85%", label: "Average Conversion Increase" },
    { value: "24/7", label: "Always-On Engagement" },
    { value: "10x", label: "Faster Response Time" },
    { value: "60%", label: "Cost Reduction" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-2xl shadow-cyan-500/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                AI Amplify
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
              <a href="#how-it-works" className="hover:text-cyan-400 transition-colors">How It Works</a>
              <a href="#results" className="hover:text-cyan-400 transition-colors">Results</a>
            </div>

            <button className="hidden md:block px-6 py-3 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105">
              Get Started
            </button>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-lg px-6 py-4 space-y-4">
            <a href="#services" className="block hover:text-cyan-400">Services</a>
            <a href="#how-it-works" className="block hover:text-cyan-400">How It Works</a>
            <a href="#results" className="block hover:text-cyan-400">Results</a>
            <button className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-full font-semibold">
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-indigo-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-500/30 backdrop-blur-sm">
              <span className="text-cyan-300 text-sm font-semibold">🚀 Transform Your Lead Generation with AI</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Convert Leads Into
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent animate-pulse">
                Revenue Automatically
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Deploy intelligent AI chatbots on WhatsApp and Instagram, plus voice callers that work 24/7 to engage, qualify, and convert your leads while you focus on growing your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all hover:scale-105 flex items-center justify-center gap-2">
                Schedule a Demo <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full font-semibold text-lg hover:bg-white/20 transition-all border border-white/20 hover:border-cyan-400/50">
                See Case Studies
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20" id="results">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20">
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primary Services */}
      <section className="py-20 px-6" id="services">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Core Services</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Specialized AI solutions designed to supercharge your lead conversion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className={`group p-8 rounded-3xl transition-all duration-500 cursor-pointer ${
                  activeService === idx
                    ? 'bg-gradient-to-br from-cyan-600/20 via-blue-600/20 to-indigo-600/20 border-2 border-cyan-500 shadow-2xl shadow-cyan-500/20 scale-105'
                    : 'bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10'
                }`}
                onMouseEnter={() => setActiveService(idx)}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all ${
                  activeService === idx ? 'bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 scale-110 shadow-lg shadow-cyan-500/50' : 'bg-white/10'
                }`}>
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-300 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-3">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`mt-6 px-6 py-3 rounded-full font-semibold transition-all flex items-center gap-2 ${
                  activeService === idx
                    ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 shadow-lg shadow-cyan-500/50'
                    : 'bg-white/10 group-hover:bg-white/20'
                }`}>
                  Learn More <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent via-blue-950/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Complete AI <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Automation Suite</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Beyond chatbots and callers, we automate your entire business workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {additionalServices.map((service, idx) => (
              <div key={idx} className="p-8 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 hover:border-cyan-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 group">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-600/20 via-blue-600/20 to-indigo-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:shadow-lg group-hover:shadow-cyan-500/30">
                  {React.cloneElement(service.icon, { className: "w-7 h-7 text-cyan-400" })}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6" id="how-it-works">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How It <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-slate-400 text-lg">Simple process, powerful results</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery Call", desc: "We understand your business goals and lead conversion challenges" },
              { step: "02", title: "Strategy Design", desc: "Custom AI solution tailored to your workflow and platforms" },
              { step: "03", title: "Implementation", desc: "Seamless integration with your WhatsApp, Instagram, and systems" },
              { step: "04", title: "Optimization", desc: "Continuous monitoring and improvement for maximum conversions" }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-7xl font-bold text-cyan-500/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
                {idx < 3 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 w-8 h-8 text-cyan-500/40" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center p-12 bg-gradient-to-br from-cyan-600/20 via-blue-600/20 to-indigo-600/20 rounded-3xl border border-cyan-500/30 backdrop-blur-sm shadow-2xl shadow-cyan-500/20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">10x Your Lead Conversion?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join businesses that are already leveraging AI to generate qualified leads on autopilot
          </p>
          <button className="px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all hover:scale-105 flex items-center gap-2 mx-auto">
            Book Your Free Consultation <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-slate-400">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white">AI Amplify</span>
          </div>
          <p className="mb-4">Transforming businesses with intelligent automation</p>
          <div className="flex justify-center gap-6 mb-4">
            <MessageCircle className="w-6 h-6 hover:text-cyan-400 cursor-pointer transition-colors" />
            <Instagram className="w-6 h-6 hover:text-cyan-400 cursor-pointer transition-colors" />
            <Phone className="w-6 h-6 hover:text-cyan-400 cursor-pointer transition-colors" />
          </div>
          <p className="text-sm">© 2025 AI Amplify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}