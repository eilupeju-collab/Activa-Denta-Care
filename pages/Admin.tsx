import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { processAdminCommand } from '../services/aiService';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import { Send, Bot, User, LayoutDashboard, Calendar, FileText, Settings, Loader2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export const Admin: React.FC = () => {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<'ai' | 'overview'>('ai');
  const [chatInput, setChatInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Welcome to Activa Dental Care. I'm Becky. Please briefly describe your symptoms so I can recommend the right consultation." }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isProcessing) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsProcessing(true);

    try {
      const response = await processAdminCommand(userMsg, state);
      
      setChatHistory(prev => [...prev, { role: 'ai', text: response.text }]);

      if (response.action) {
        console.log("Dispatching Action:", response.action);
        // Add ID if missing for certain actions
        if (['ADD_SERVICE', 'ADD_FAQ', 'ADD_DOCTOR'].includes(response.action.type)) {
             if (!response.action.payload.id) {
                 response.action.payload.id = uuidv4();
             }
        }
        dispatch(response.action);
      }
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', text: "Sorry, I encountered an error processing your request." }]);
    } finally {
      setIsProcessing(false);
    }
  };

  // Analytics Data Prep
  const appointmentData = state.appointments.reduce((acc: any[], curr) => {
      const date = curr.date;
      const found = acc.find(a => a.name === date);
      if (found) found.count++;
      else acc.push({ name: date, count: 1 });
      return acc;
  }, []);

  const revenueData = state.services.map(s => ({
      name: s.name,
      price: s.price
  }));

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6">
          <h2 className="text-white font-bold text-xl flex items-center">
             <Bot className="mr-2 text-teal-400" /> Activa OS
          </h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button 
            onClick={() => setActiveTab('ai')}
            className={`flex items-center w-full p-3 rounded-lg transition ${activeTab === 'ai' ? 'bg-teal-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <Bot className="w-5 h-5 mr-3" /> AI Commander
          </button>
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center w-full p-3 rounded-lg transition ${activeTab === 'overview' ? 'bg-teal-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" /> Dashboard
          </button>
          <div className="text-xs font-semibold text-slate-500 uppercase mt-8 mb-2 px-3">Quick Links</div>
          <div className="flex items-center w-full p-3 text-slate-400 cursor-not-allowed">
            <Calendar className="w-5 h-5 mr-3" /> Calendar
          </div>
          <div className="flex items-center w-full p-3 text-slate-400 cursor-not-allowed">
            <FileText className="w-5 h-5 mr-3" /> CMS Pages
          </div>
          <div className="flex items-center w-full p-3 text-slate-400 cursor-not-allowed">
            <Settings className="w-5 h-5 mr-3" /> Settings
          </div>
        </nav>
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
           System v2.4.0
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {activeTab === 'ai' && (
          <div className="max-w-4xl mx-auto h-[85vh] flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            {/* Chat Header */}
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
               <div>
                  <h2 className="font-bold text-slate-800">AI Administrator</h2>
                  <p className="text-xs text-slate-500">Powered by Gemini 3 Flash</p>
               </div>
               <div className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded">Active</div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-teal-600 text-white rounded-tr-none shadow-md' : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none shadow-sm'}`}>
                    <div className="flex items-center mb-1 text-xs opacity-70 font-semibold">
                       {msg.role === 'user' ? <User className="w-3 h-3 mr-1"/> : <Bot className="w-3 h-3 mr-1"/>}
                       {msg.role === 'user' ? 'You' : 'Becky'}
                    </div>
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                </div>
              ))}
              {isProcessing && (
                 <div className="flex justify-start animate-pulse">
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center space-x-2">
                       <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
                       <span className="text-sm text-slate-500">Becky is thinking...</span>
                    </div>
                 </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-200">
               <form onSubmit={handleSendMessage} className="relative">
                 <input 
                    type="text" 
                    className="w-full pl-4 pr-14 py-4 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-700 placeholder-slate-400"
                    placeholder="Ask Becky about appointments, services, or performance tips..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    disabled={isProcessing}
                 />
                 <button 
                    type="submit" 
                    disabled={!chatInput.trim() || isProcessing}
                    className="absolute right-2 top-2 p-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition disabled:opacity-50"
                 >
                    <Send className="w-5 h-5" />
                 </button>
               </form>
               <div className="mt-2 text-center text-xs text-slate-400">
                  AI can make mistakes. Please verify critical data changes.
               </div>
            </div>
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
             <h1 className="text-2xl font-bold text-slate-800">Practice Overview</h1>
             
             {/* Stats Cards */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                   <div className="text-slate-500 text-sm mb-1">Total Revenue Potential</div>
                   <div className="text-2xl font-bold text-slate-900">
                     ${state.appointments.length * 150} <span className="text-xs text-green-500 font-normal">+12%</span>
                   </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                   <div className="text-slate-500 text-sm mb-1">Pending Appointments</div>
                   <div className="text-2xl font-bold text-amber-500">
                     {state.appointments.filter(a => a.status === 'pending').length}
                   </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                   <div className="text-slate-500 text-sm mb-1">Active Services</div>
                   <div className="text-2xl font-bold text-teal-600">
                     {state.services.length}
                   </div>
                </div>
             </div>

             {/* Charts */}
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                  <h3 className="font-semibold text-slate-800 mb-6">Appointments by Date</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={appointmentData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip />
                        <Line type="monotone" dataKey="count" stroke="#0d9488" strokeWidth={3} dot={{r: 4}} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                  <h3 className="font-semibold text-slate-800 mb-6">Service Pricing</h3>
                   <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tick={false} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip />
                        <Bar dataKey="price" fill="#0f172a" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                   </div>
                </div>
             </div>

             {/* Recent Appointments Table */}
             <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
               <div className="p-6 border-b border-slate-100">
                 <h3 className="font-semibold text-slate-800">Recent Bookings</h3>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm text-slate-600">
                   <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                     <tr>
                       <th className="px-6 py-4">Patient</th>
                       <th className="px-6 py-4">Date</th>
                       <th className="px-6 py-4">Status</th>
                       <th className="px-6 py-4">Action</th>
                     </tr>
                   </thead>
                   <tbody>
                     {state.appointments.map(appt => (
                       <tr key={appt.id} className="border-b border-slate-50 last:border-none hover:bg-slate-50">
                         <td className="px-6 py-4 font-medium">{appt.patientName}</td>
                         <td className="px-6 py-4">{appt.date} at {appt.time}</td>
                         <td className="px-6 py-4">
                           <span className={`px-2 py-1 rounded text-xs font-semibold ${
                             appt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                             appt.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                             'bg-red-100 text-red-700'
                           }`}>
                             {appt.status.toUpperCase()}
                           </span>
                         </td>
                         <td className="px-6 py-4">
                           {appt.status === 'pending' && (
                             <button 
                               onClick={() => dispatch({type: 'UPDATE_APPOINTMENT_STATUS', payload: {id: appt.id, status: 'confirmed'}})}
                               className="text-teal-600 hover:underline mr-3"
                             >
                               Confirm
                             </button>
                           )}
                           <button className="text-slate-400 hover:text-slate-600">Details</button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
                 {state.appointments.length === 0 && (
                   <div className="p-8 text-center text-slate-400">No appointments found.</div>
                 )}
               </div>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};