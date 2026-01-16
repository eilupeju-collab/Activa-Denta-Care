import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Page } from '../types';
import { Star, Clock, Shield, CheckCircle, Bot, Network, Activity, MessageCircle, ArrowRight, MapPin, Phone, Mail, CreditCard, Sparkles, Search, Zap, Crosshair } from 'lucide-react';

interface HomeProps {
  setPage: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ setPage }) => {
  const { state } = useApp();
  const { config, services, doctors, testimonials, faqs } = state;
  const color = config.primaryColor;
  const [formStatus, setFormStatus] = useState<'idle' | 'submitted'>('idle');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitted');
    setTimeout(() => setFormStatus('idle'), 3000);
  };

  return (
    <div className="animate-fade-in selection:bg-teal-200 selection:text-teal-900">
      
      {/* Global Styles for Custom Animations */}
      <style>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
          50% { transform: translateY(0) translateX(20px); opacity: 0.2; }
          75% { transform: translateY(20px) translateX(10px); opacity: 0.5; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-[850px] flex flex-col overflow-hidden group">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0 transform group-hover:scale-105 transition-transform duration-[20s] ease-linear">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&auto=format&fit=crop&q=80" 
              alt="Bright Dental Examination Room" 
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-slate-900/30 mix-blend-multiply"></div>
            <div className={`absolute inset-0 bg-gradient-to-b from-${color}-900/60 via-transparent to-${color}-900/90 opacity-90`}></div>
        </div>

        {/* Particles Effect */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full bg-white blur-sm"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                animation: `float-particle ${Math.random() * 10 + 10}s infinite linear`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        {/* Content Container - Split Layout */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow flex flex-col justify-between">
          
          {/* UPPER CENTRAL: Title & Subtitle */}
          <div className="flex flex-col items-center text-center pt-16 md:pt-24 max-w-5xl mx-auto animate-fade-in-down">
            <div className="mb-6 inline-flex cursor-default hover:scale-105 transition-transform duration-300">
              <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-white/10 text-white border border-white/20 backdrop-blur-md shadow-lg ring-2 ring-white/10 hover:ring-white/30 transition-all`}>
                <Star className="w-4 h-4 mr-2 text-yellow-400 fill-yellow-400 animate-pulse" /> 
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-100 to-yellow-300">
                  Voted Best Local Dentist 2024
                </span>
              </div>
            </div>

            {/* Adjusted Title Size */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-2xl tracking-tight max-w-4xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-teal-50 to-teal-200 hover:text-white transition-colors duration-500 cursor-default">
                {config.heroTitle}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-100 leading-relaxed max-w-3xl drop-shadow-md font-medium hover:text-white transition-colors duration-300">
              {config.heroSubtitle}
            </p>
          </div>

          {/* BOTTOM LEFT: Buttons & Badges */}
          <div className="flex flex-col items-start text-left pb-8 md:pb-12 animate-fade-in-up">
            <div className="flex flex-col sm:flex-row gap-5 justify-start w-full sm:w-auto">
              <button 
                onClick={() => setPage(Page.BOOKING)}
                className={`group bg-gradient-to-r from-${color}-500 to-${color}-400 hover:from-${color}-400 hover:to-${color}-300 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-${color}-900/20 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex justify-center items-center relative overflow-hidden`}
              >
                <span className="relative z-10 flex items-center">Speak with Becky <Bot className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" /></span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
              <button className={`group px-8 py-4 rounded-xl font-bold text-${color}-900 bg-white border border-white hover:bg-slate-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1`}>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 group-hover:from-${color}-600 group-hover:to-${color}-500 transition-all">
                  View Services
                </span>
              </button>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-start gap-4 sm:gap-8 text-sm text-white/90 font-medium">
              <div className="flex items-center bg-black/30 px-4 py-2 rounded-lg backdrop-blur-md border border-white/10 hover:bg-black/40 transition cursor-default hover:border-${color}-400/50">
                  <Clock className="w-4 h-4 mr-2 text-teal-300" /> Same-day Appts
              </div>
              <div className="flex items-center bg-black/30 px-4 py-2 rounded-lg backdrop-blur-md border border-white/10 hover:bg-black/40 transition cursor-default hover:border-${color}-400/50">
                  <Shield className="w-4 h-4 mr-2 text-teal-300" /> Insurance Accepted
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-teal-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header with High-Quality Images */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-16">
            
            {/* Left Image: Dentist Exam with Mirror */}
            <div className="hidden md:block relative group hover:z-20">
                <div className={`absolute inset-0 bg-teal-200 rounded-3xl transform rotate-3 scale-105 transition duration-500 opacity-20 group-hover:rotate-6`}></div>
                
                <div className="relative w-64 h-48 lg:w-80 lg:h-60 bg-white rounded-3xl shadow-xl border-4 border-white overflow-hidden flex flex-col items-center justify-center">
                   <img 
                    src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&auto=format&fit=crop&q=80"
                    alt="Dentist Examining Patient" 
                    className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                   <div className="absolute bottom-3 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs text-teal-700 font-bold shadow-sm flex items-center">
                     <CheckCircle className="w-3 h-3 mr-1" /> Gentle Care
                   </div>
                </div>
            </div>

            {/* Central Text */}
            <div className="text-center max-w-xl px-4">
              <h2 className="text-4xl font-black mb-4 tracking-tight">
                <span className={`bg-clip-text text-transparent bg-gradient-to-r from-${color}-700 via-${color}-600 to-blue-600`}>
                  Comprehensive Care
                </span>
              </h2>
              <p className="text-slate-600 text-lg hover:text-slate-900 transition-colors">We use the latest technology to provide a full range of dental services under one roof.</p>
            </div>

            {/* Right Image: Dentist Checking Shade/Results */}
            <div className="hidden md:block relative group hover:z-20">
                <div className={`absolute inset-0 bg-blue-200 rounded-3xl transform -rotate-3 scale-105 transition duration-500 opacity-20 group-hover:-rotate-6`}></div>
                
                <div className="relative w-64 h-48 lg:w-80 lg:h-60 bg-white rounded-3xl shadow-xl border-4 border-white overflow-hidden flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&auto=format&fit=crop&q=80"
                      alt="Dental Shade Match"
                      className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                    <div className="absolute bottom-3 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs text-blue-700 font-bold shadow-sm flex items-center">
                        <Zap className="w-3 h-3 mr-1 fill-blue-700" /> Precision
                    </div>
                </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-teal-100 hover:shadow-2xl hover:shadow-teal-100/50 transition-all duration-500 transform hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-700 ease-out`}></div>
                
                <div className={`relative w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-${color}-600 group-hover:bg-gradient-to-br group-hover:from-${color}-500 group-hover:to-${color}-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className={`relative text-xl font-bold text-slate-900 mb-3 group-hover:text-${color}-700 transition-colors`}>{service.name}</h3>
                <p className="relative text-slate-500 text-sm mb-4 leading-relaxed group-hover:text-slate-600">{service.description}</p>
                <div className={`relative text-${color}-700 font-bold text-lg flex items-center group-hover:translate-x-2 transition-transform`}>
                  ${service.price} <ArrowRight className={`w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-${color}-500`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Your Visit Section (New) */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">
               <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
                Plan Your Visit
               </span>
            </h2>
            <p className="text-slate-500 text-lg">Everything you need to know before you arrive.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            
            {/* 1. Contact & Hours */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-full hover:shadow-xl transition-shadow duration-300 group">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center group-hover:text-teal-600 transition-colors">
                <div className={`p-2 rounded-lg bg-teal-50 text-teal-600 mr-3 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300`}>
                  <Clock className="w-5 h-5" /> 
                </div>
                Contact & Hours
              </h3>
              
              <div className="space-y-8">
                <div>
                   <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">Get in Touch</div>
                   <ul className="space-y-3 mb-6">
                      <li className="flex items-center text-slate-700">
                         <Phone className={`w-4 h-4 mr-3 text-${color}-500`} />
                         {config.contactPhone}
                      </li>
                      <li className="flex items-center text-slate-700">
                         <Mail className={`w-4 h-4 mr-3 text-${color}-500`} />
                         {config.contactEmail}
                      </li>
                      <li className="flex items-center text-slate-700">
                         <MapPin className={`w-4 h-4 mr-3 text-${color}-500`} />
                         {config.address}
                      </li>
                   </ul>
                </div>

                <div>
                  <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">Weekly Schedule</div>
                  <ul className="text-slate-700 space-y-3 text-sm">
                    <li className="flex justify-between border-b border-slate-100 pb-2 hover:bg-slate-50 px-2 -mx-2 rounded transition-colors"><span>Mon - Fri</span> <span className="font-bold">10:00 AM - 6:00 PM</span></li>
                    <li className="flex justify-between border-b border-slate-100 pb-2 hover:bg-slate-50 px-2 -mx-2 rounded transition-colors"><span>Saturday</span> <span className="font-bold">10:00 AM - 2:00 PM</span></li>
                    <li className="flex justify-between hover:bg-slate-50 px-2 -mx-2 rounded transition-colors"><span>Sunday</span> <span className="text-red-400 font-medium">Closed</span></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. Pricing */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-full hover:shadow-xl transition-shadow duration-300 group">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center group-hover:text-teal-600 transition-colors">
                <div className={`p-2 rounded-lg bg-teal-50 text-teal-600 mr-3 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300`}>
                  <CreditCard className="w-5 h-5" /> 
                </div>
                Transparent Pricing
              </h3>
              <p className="text-slate-500 text-sm mb-6">We believe in transparent pricing. Here are our base rates for common procedures.</p>
              
              <div className="space-y-4">
                {services.map(s => (
                  <div key={s.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-teal-50 transition-all duration-300 border border-transparent hover:border-teal-100 cursor-default group/price">
                    <span className="font-medium text-slate-700 group-hover/price:text-teal-900">{s.name}</span>
                    <span className={`font-bold text-${color}-600 bg-${color}-50 px-3 py-1 rounded-lg group-hover/price:bg-white group-hover/price:shadow-sm transition-all`}>${s.price}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl text-xs text-slate-500 leading-relaxed border border-slate-200 shadow-inner">
                <span className="font-bold block mb-1 text-slate-700 flex items-center"><Shield className="w-3 h-3 mr-1"/> Insurance Note:</span>
                Prices listed are for out-of-pocket payments. We accept most major PPO insurance plans which may cover 50-100% of these costs.
              </div>
            </div>

            {/* 3. Start Your Journey Form */}
            <div className={`bg-gradient-to-br from-${color}-600 to-${color}-800 p-8 rounded-3xl shadow-2xl shadow-${color}-900/20 text-white relative overflow-hidden h-full flex flex-col group`}>
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-32 h-32 bg-black/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2 flex items-center">
                   Start Your Journey <Sparkles className="w-5 h-5 ml-2 text-yellow-300 animate-pulse"/>
                </h3>
                <p className="text-white/80 text-sm mb-8 font-medium">
                  Ready to transform your smile? Fill out this quick form and our team will contact you within 24 hours.
                </p>

                {formStatus === 'submitted' ? (
                  <div className="bg-white/20 backdrop-blur-md rounded-xl p-8 text-center animate-fade-in border border-white/20">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-bold text-lg mb-2 text-white">Request Sent!</h4>
                    <p className="text-sm text-white/90">We'll be in touch shortly.</p>
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={handleQuickSubmit}>
                    <div className="group/input">
                      <label className="block text-xs font-bold text-white/80 uppercase mb-1 ml-1 group-hover/input:text-white transition-colors">Full Name</label>
                      <input 
                        required 
                        type="text" 
                        className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all" 
                        placeholder="Jane Doe" 
                      />
                    </div>
                    <div className="group/input">
                      <label className="block text-xs font-bold text-white/80 uppercase mb-1 ml-1 group-hover/input:text-white transition-colors">Phone Number</label>
                      <input 
                        required 
                        type="tel" 
                        className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all" 
                        placeholder="(555) 000-0000" 
                      />
                    </div>
                    <div className="group/input">
                      <label className="block text-xs font-bold text-white/80 uppercase mb-1 ml-1 group-hover/input:text-white transition-colors">Interest</label>
                      <select className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all [&>option]:text-slate-900 cursor-pointer">
                        <option value="checkup">General Checkup</option>
                        <option value="whitening">Whitening</option>
                        <option value="consultation">Consultation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <button type="submit" className="w-full bg-white text-teal-800 font-bold py-4 rounded-xl hover:bg-teal-50 transition-all shadow-lg hover:shadow-xl mt-4 flex items-center justify-center transform hover:-translate-y-1">
                      Request Callback <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Industry Landscape Section */}
      <section className="py-24 bg-slate-900 text-slate-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16">
            
            {/* Left Image: Dentist Examination */}
            <div className="relative group w-64 h-48 lg:w-80 lg:h-60 flex-shrink-0 mb-8 md:mb-0">
                <div className="absolute inset-0 bg-teal-500/20 rounded-3xl transform -rotate-3 transition-transform group-hover:rotate-0"></div>
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&auto=format&fit=crop&q=80" 
                  alt="Dentist performing examination" 
                  className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-2xl border-2 border-slate-700 opacity-80 group-hover:opacity-100 transition-opacity"
                />
            </div>

            <div className="text-center max-w-2xl px-4">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                 <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-200 via-blue-200 to-purple-200 animate-pulse">
                  AI in Healthcare
                 </span>
              </h2>
              <p className="text-slate-400 text-lg">
                Leading healthcare providers are adopting AI to improve patient care and administrative efficiency.
                Here is how the industry is evolving.
              </p>
            </div>

            {/* Right Image: Patient with Mirror (Updated) */}
            <div className="relative group w-64 h-48 lg:w-80 lg:h-60 flex-shrink-0 mt-8 md:mt-0">
                <div className="absolute inset-0 bg-blue-500/20 rounded-3xl transform rotate-3 transition-transform group-hover:rotate-0"></div>
                <img 
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&auto=format&fit=crop&q=80" 
                  alt="Patient checking smile in mirror" 
                  className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-2xl border-2 border-slate-700 opacity-80 group-hover:opacity-100 transition-opacity"
                />
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Card 1 */}
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-teal-500/50 hover:bg-slate-800/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(20,184,166,0.1)] group">
              <div className="bg-teal-900/50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-teal-400 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <Network className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-teal-300 transition-colors">Large Clinic Networks</h3>
              <p className="text-xs text-slate-500 mb-6 uppercase tracking-widest font-bold border-l-2 border-teal-500 pl-3">Administrative & Scheduling</p>
              <ul className="space-y-6">
                <li className="group/li">
                  <strong className="text-teal-200 block mb-1 group-hover/li:text-white transition-colors">24/7 Virtual Support</strong>
                  <p className="text-sm leading-relaxed text-slate-400 group-hover/li:text-slate-300">Uses conversational chatbots for 24/7 Q&A and website navigation, acting as a "virtual receptionist".</p>
                </li>
                <li className="group/li">
                   <strong className="text-teal-200 block mb-1 group-hover/li:text-white transition-colors">Smart Triage Systems</strong>
                   <p className="text-sm leading-relaxed text-slate-400 group-hover/li:text-slate-300">Utilizes digital workflows to triage patients and route them to appropriate care pathways.</p>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-purple-500/50 hover:bg-slate-800/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] group">
              <div className="bg-purple-900/50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                <Activity className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">Virtual-First Platforms</h3>
              <p className="text-xs text-slate-500 mb-6 uppercase tracking-widest font-bold border-l-2 border-purple-500 pl-3">Clinical "Digital Dentist"</p>
              <ul className="space-y-6">
                <li className="group/li">
                  <strong className="text-purple-200 block mb-1 group-hover/li:text-white transition-colors">AI Diagnostics</strong>
                  <p className="text-sm leading-relaxed text-slate-400 group-hover/li:text-slate-300">Computer vision analyzes X-rays and scans to assist dentists in detecting issues early.</p>
                </li>
                <li className="group/li">
                   <strong className="text-purple-200 block mb-1 group-hover/li:text-white transition-colors">Voice-Auto Charting</strong>
                   <p className="text-sm leading-relaxed text-slate-400 group-hover/li:text-slate-300">Uses voice-enabled AI for auto-charting and automated conversational tools for scheduling.</p>
                </li>
              </ul>
            </div>

             {/* Card 3 */}
             <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] group">
              <div className="bg-blue-900/50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                <MessageCircle className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">Private Practices</h3>
              <p className="text-xs text-slate-500 mb-6 uppercase tracking-widest font-bold border-l-2 border-blue-500 pl-3">Intake & Conversion</p>
              <ul className="space-y-6">
                <li className="group/li">
                  <strong className="text-blue-200 block mb-1 group-hover/li:text-white transition-colors">SMS Engagement</strong>
                  <p className="text-sm leading-relaxed text-slate-400 group-hover/li:text-slate-300">Simple "widget" chatbots that capture leads via SMS for booking appointments.</p>
                </li>
                <li className="group/li">
                   <strong className="text-blue-200 block mb-1 group-hover/li:text-white transition-colors">Automated Intake</strong>
                   <p className="text-sm leading-relaxed text-slate-400 group-hover/li:text-slate-300">Live chat and triage bots to handle initial inquiries and registration.</p>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom CTA connecting to Becky */}
          <div className="bg-gradient-to-r from-teal-900 to-slate-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between border border-teal-500/30 shadow-2xl relative overflow-hidden group hover:border-teal-500/50 transition-colors">
              <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl group-hover:bg-teal-500/20 transition-colors duration-700"></div>
              <div className="relative z-10 mb-8 md:mb-0 md:pr-8">
                  <h3 className="text-3xl font-bold text-white mb-3">Experience the Future with Becky</h3>
                  <p className="text-slate-300 max-w-xl text-lg leading-relaxed">
                      Just like the industry leaders, Activa Dental Care utilizes advanced AI. 
                      Meet <strong className="text-teal-300">Becky</strong>, our intelligent agent designed to streamline your care journey, 
                      from booking to check-up.
                  </p>
              </div>
              <button 
                  onClick={() => setPage(Page.BOOKING)}
                  className="relative z-10 bg-white text-slate-900 hover:bg-teal-50 px-8 py-4 rounded-xl font-bold transition-all flex items-center whitespace-nowrap shadow-lg hover:shadow-teal-500/20 hover:scale-105"
              >
                  Chat with Becky <ArrowRight className="w-5 h-5 ml-2 text-teal-600" />
              </button>
          </div>
        </div>
      </section>

      {/* Doctors / Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="mb-12 text-center md:text-left">
             <h2 className="text-4xl font-black text-slate-900 mb-4 inline-block bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
               Meet Our Specialists
             </h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             {doctors.map(doc => (
               <div key={doc.id} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl flex flex-col sm:flex-row gap-6 items-start border border-slate-100 hover:border-teal-100 transition-all duration-300 group">
                  <div className="relative overflow-hidden rounded-2xl w-32 h-32 flex-shrink-0">
                    <img src={doc.imageUrl} alt={doc.name} className="w-full h-full object-cover bg-slate-200 transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">{doc.name}</h3>
                    <p className={`text-${color}-600 font-bold mb-3`}>{doc.role}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {doc.qualifications.map((q, i) => (
                        <span key={i} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium border border-slate-200">{q}</span>
                      ))}
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">{doc.bio}</p>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-24 bg-gradient-to-br from-${color}-600 to-${color}-800 text-white relative overflow-hidden`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header with Images */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16">
             {/* Left Image */}
             <div className="hidden md:block relative group">
                <div className="absolute inset-0 bg-white/20 rounded-3xl transform rotate-6 scale-95 transition duration-500 group-hover:rotate-12"></div>
                <img 
                    src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&auto=format&fit=crop&q=80"
                    alt="Gentle dental care" 
                    className="relative w-64 h-40 object-cover rounded-2xl shadow-xl transform -rotate-3 group-hover:rotate-0 group-hover:scale-105 transition duration-500 border-4 border-white/30"
                />
            </div>

            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-lg">Patient Stories</h2>
              <p className="text-white/80 max-w-lg mx-auto text-lg">See what our community has to say about their experience with us.</p>
            </div>

             {/* Right Image */}
             <div className="hidden md:block relative group">
                <div className="absolute inset-0 bg-white/20 rounded-3xl transform -rotate-6 scale-95 transition duration-500 group-hover:-rotate-12"></div>
                <img 
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&auto=format&fit=crop&q=80"
                    alt="Smiling patient" 
                    className="relative w-64 h-40 object-cover rounded-2xl shadow-xl transform rotate-3 group-hover:rotate-0 group-hover:scale-105 transition duration-500 border-4 border-white/30"
                />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-300 fill-yellow-300 drop-shadow-sm" />)}
                </div>
                <p className="text-xl italic mb-6 opacity-90 font-serif leading-relaxed">"{t.text}"</p>
                <div className="font-bold text-lg flex items-center">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center mr-3 text-sm font-bold border border-white/20 shadow-inner">
                      {t.patientName.charAt(0)}
                   </div>
                   {t.patientName}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-slate-900 mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map(faq => (
              <div key={faq.id} className="border-b border-slate-100 pb-6 group hover:bg-slate-50 p-4 rounded-2xl transition-colors cursor-default">
                <h4 className="text-lg font-bold text-slate-800 mb-2 flex items-center group-hover:text-teal-700 transition-colors">
                  <CheckCircle className={`w-5 h-5 text-${color}-500 mr-3 flex-shrink-0`} />
                  {faq.question}
                </h4>
                <p className="text-slate-600 ml-8 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-center px-4 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50"></div>
         <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Ready for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-emerald-200">brighter smile?</span>
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto text-xl">Book your appointment online in less than 2 minutes. We handle the rest.</p>
          <button 
            onClick={() => setPage(Page.BOOKING)}
            className={`group bg-gradient-to-r from-${color}-500 to-${color}-400 hover:from-${color}-400 hover:to-${color}-300 text-white px-12 py-5 rounded-2xl font-bold text-xl transition-all shadow-lg shadow-${color}-500/30 flex items-center justify-center mx-auto hover:scale-105 hover:shadow-2xl hover:shadow-${color}-400/40`}
          >
            Speak with Becky <Bot className="w-6 h-6 ml-3 group-hover:animate-bounce" />
          </button>
        </div>
      </section>
    </div>
  );
};