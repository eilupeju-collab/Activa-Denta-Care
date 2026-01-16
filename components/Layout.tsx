import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Page } from '../types';
import { Menu, X, Calendar, Phone, MapPin, ShieldCheck, UserCog, Bot, Mail } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setPage: (page: Page) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, setPage }) => {
  const { state } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Dynamic color classes based on config
  const color = state.config.primaryColor;

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-600">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center cursor-pointer" onClick={() => setPage(Page.HOME)}>
              <div className={`bg-${color}-600 p-2 rounded-lg mr-3`}>
                 <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">
                Activa Dental Care
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => setPage(Page.HOME)}
                className={`text-sm font-medium hover:text-${color}-600 transition ${currentPage === Page.HOME ? `text-${color}-600` : 'text-slate-500'}`}
              >
                Home
              </button>
              <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition">Services</button>
              <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition">Doctors</button>
              
              <button 
                onClick={() => setPage(Page.BOOKING)}
                className={`bg-${color}-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-${color}-700 transition shadow-lg shadow-${color}-200 flex items-center`}
              >
                <Bot className="w-4 h-4 mr-2" />
                Speak with Becky
              </button>

              <button 
                onClick={() => setPage(Page.ADMIN)}
                className="text-slate-400 hover:text-slate-600"
                title="Staff Login"
              >
                <UserCog className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-500 hover:text-slate-700">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4">
             <button onClick={() => { setPage(Page.HOME); setMobileMenuOpen(false); }} className="block w-full text-left font-medium text-slate-600">Home</button>
             <button onClick={() => { setPage(Page.BOOKING); setMobileMenuOpen(false); }} className="block w-full text-left font-medium text-slate-600">Speak with Becky</button>
             <button onClick={() => { setPage(Page.ADMIN); setMobileMenuOpen(false); }} className="block w-full text-left font-medium text-slate-400">Staff Access</button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center text-white font-bold text-xl mb-4">
               <ShieldCheck className="h-6 w-6 mr-2" /> Activa Dental Care
            </div>
            <p className="text-sm text-slate-400 mb-6">
              Providing compassionate, cutting-edge dental care for the whole family since 2010.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-slate-400">
                <Phone className="h-4 w-4 mr-3" />
                {state.config.contactPhone}
              </div>
              <div className="flex items-center text-slate-400">
                <Mail className="h-4 w-4 mr-3" />
                {state.config.contactEmail}
              </div>
              <div className="flex items-center text-slate-400">
                <MapPin className="h-4 w-4 mr-3" />
                {state.config.address}
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {state.services.slice(0, 4).map(s => (
                <li key={s.id}>{s.name}</li>
              ))}
            </ul>
          </div>

          <div>
             <h3 className="text-white font-semibold mb-4">Hours</h3>
             <ul className="space-y-2 text-sm text-slate-400">
               <li className="flex justify-between"><span>Mon - Fri</span> <span>10:00 AM - 6:00 PM</span></li>
               <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 2:00 PM</span></li>
               <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
             </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Activa Dental Care. All rights reserved. HIPAA Compliant.
        </div>
      </footer>
    </div>
  );
};