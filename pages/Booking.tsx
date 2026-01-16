import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Page } from '../types';
import { Check, AlertCircle, Bot, FileText, ArrowLeft } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { VoiceCall } from '../components/VoiceCall';

interface BookingProps {
  setPage: (page: Page) => void;
}

export const Booking: React.FC<BookingProps> = ({ setPage }) => {
  const { state, dispatch } = useApp();
  const [mode, setMode] = useState<'selection' | 'voice' | 'form'>('selection');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceId: '',
    doctorId: '',
    date: '',
    time: '',
    patientName: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAppointment = {
      id: uuidv4(),
      ...formData,
      status: 'pending' as const
    };
    dispatch({ type: 'ADD_APPOINTMENT', payload: newAppointment });
    setSubmitted(true);
  };

  const color = state.config.primaryColor;

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center animate-fade-in">
        <div className={`w-20 h-20 bg-${color}-100 rounded-full flex items-center justify-center mb-6`}>
          <Check className={`w-10 h-10 text-${color}-600`} />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Booking Request Sent!</h2>
        <p className="text-slate-500 max-w-md mb-8">
          Thank you, {formData.patientName}. We have received your request for {formData.date}. 
          Our team will confirm via email shortly.
        </p>
        <button 
          onClick={() => setPage(Page.HOME)}
          className="text-slate-600 font-medium hover:underline"
        >
          Return Home
        </button>
      </div>
    );
  }

  // Voice Call Mode
  if (mode === 'voice') {
     return (
        <div className="bg-slate-900 min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex flex-col">
           <div className="max-w-4xl mx-auto w-full flex-grow flex flex-col">
              <button 
                 onClick={() => setMode('selection')}
                 className="self-start text-slate-400 hover:text-white mb-6 flex items-center transition"
              >
                 <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </button>
              <div className="flex-grow">
                 <VoiceCall onEndCall={() => setMode('selection')} />
              </div>
           </div>
        </div>
     );
  }

  // Form Mode (Existing code wrapped)
  if (mode === 'form') {
      return (
        <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <button 
                onClick={() => setMode('selection')}
                className="mb-8 text-slate-500 hover:text-slate-800 flex items-center transition"
            >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Options
            </button>
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-slate-900">Book Your Visit</h1>
              <p className="text-slate-500 mt-2">Follow the steps to schedule your appointment.</p>
            </div>
    
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Progress Bar */}
              <div className="bg-slate-100 h-2 w-full">
                <div 
                  className={`h-full bg-${color}-500 transition-all duration-500`} 
                  style={{ width: step === 1 ? '50%' : '100%' }}
                ></div>
              </div>
    
              <form onSubmit={handleSubmit} className="p-8 md:p-12">
                {step === 1 && (
                  <div className="space-y-6 animate-fade-in">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Select Service</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {state.services.map(s => (
                          <div 
                            key={s.id}
                            onClick={() => setFormData({...formData, serviceId: s.id})}
                            className={`cursor-pointer p-4 rounded-xl border-2 transition ${formData.serviceId === s.id ? `border-${color}-500 bg-${color}-50` : 'border-slate-200 hover:border-slate-300'}`}
                          >
                            <div className="font-semibold text-slate-900">{s.name}</div>
                            <div className="text-sm text-slate-500">${s.price} • {s.durationMin} min</div>
                          </div>
                        ))}
                      </div>
                    </div>
    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Doctor (Optional)</label>
                      <select 
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        value={formData.doctorId}
                        onChange={e => setFormData({...formData, doctorId: e.target.value})}
                      >
                        <option value="">Any available specialist</option>
                        {state.doctors.map(d => (
                          <option key={d.id} value={d.id}>{d.name} ({d.role})</option>
                        ))}
                      </select>
                    </div>
    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                        <input 
                          type="date" 
                          required
                          className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                          value={formData.date}
                          onChange={e => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Time</label>
                        <select 
                          required
                          className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                          value={formData.time}
                          onChange={e => setFormData({...formData, time: e.target.value})}
                        >
                          <option value="">Select time</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="15:00">03:00 PM</option>
                        </select>
                      </div>
                    </div>
    
                    <div className="pt-6">
                      <button 
                        type="button"
                        disabled={!formData.serviceId || !formData.date || !formData.time}
                        onClick={() => setStep(2)}
                        className={`w-full bg-${color}-600 text-white py-4 rounded-xl font-bold hover:bg-${color}-700 transition disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        Next Step
                      </button>
                    </div>
                  </div>
                )}
    
                {step === 2 && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                        <input 
                          type="text" required
                          className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                          value={formData.patientName}
                          onChange={e => setFormData({...formData, patientName: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                        <input 
                          type="tel" required
                          className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                      <input 
                        type="email" required
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
    
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Notes or Medical Concerns (Optional)</label>
                       <textarea 
                          className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none h-24"
                          value={formData.notes}
                          onChange={e => setFormData({...formData, notes: e.target.value})}
                       />
                    </div>
    
                    <div className="bg-blue-50 p-4 rounded-lg flex items-start text-sm text-blue-700">
                      <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                      Your information is encrypted and HIPAA compliant. We never share your data.
                    </div>
    
                    <div className="pt-6 flex gap-4">
                      <button 
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-1/3 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition"
                      >
                        Back
                      </button>
                      <button 
                        type="submit"
                        className={`w-2/3 bg-${color}-600 text-white py-4 rounded-xl font-bold hover:bg-${color}-700 transition shadow-lg`}
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      );
  }

  // Selection Mode (Default)
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full">
         <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">How would you like to connect?</h1>
            <p className="text-slate-500 text-lg">Choose the method that works best for you.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Option 1: Becky */}
            <div 
               onClick={() => setMode('voice')}
               className="bg-slate-900 rounded-3xl p-8 cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-2xl group relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 p-32 bg-teal-500/20 rounded-full blur-3xl -mr-16 -mt-16 transition group-hover:bg-teal-500/30"></div>
               <div className="relative z-10 flex flex-col h-full items-center text-center">
                  <div className="w-20 h-20 bg-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-teal-500/50 transition">
                     <Bot className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Speak with Becky</h2>
                  <p className="text-slate-400 mb-6">Our AI assistant can check availability and answer questions instantly via voice.</p>
                  <span className="mt-auto inline-flex items-center text-teal-400 font-bold group-hover:translate-x-1 transition">
                     Start Call <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </span>
               </div>
            </div>

            {/* Option 2: Classic Form */}
            <div 
               onClick={() => setMode('form')}
               className="bg-white rounded-3xl p-8 cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-xl border border-slate-100 group"
            >
               <div className="flex flex-col h-full items-center text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-slate-200 transition">
                     <FileText className="w-10 h-10 text-slate-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Online Form</h2>
                  <p className="text-slate-500 mb-6">Prefer to type? Use our classic booking form to schedule your visit.</p>
                  <span className="mt-auto inline-flex items-center text-slate-600 font-bold group-hover:translate-x-1 transition">
                     Open Form <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </span>
               </div>
            </div>
         </div>
         
         <div className="mt-12 text-center">
             <button onClick={() => setPage(Page.HOME)} className="text-slate-400 hover:text-slate-600">
                Cancel and return home
             </button>
         </div>
      </div>
    </div>
  );
};