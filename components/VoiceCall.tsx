import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Type, FunctionDeclaration } from '@google/genai';
import { Mic, MicOff, PhoneOff, Activity, Volume2, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { createPcmBlob, decodeAudioData, base64ToUint8Array, playChime } from '../utils/audioUtils';
import { v4 as uuidv4 } from 'uuid';

interface VoiceCallProps {
  onEndCall: () => void;
}

export const VoiceCall: React.FC<VoiceCallProps> = ({ onEndCall }) => {
  const { state, dispatch } = useApp();
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [status, setStatus] = useState<'connecting' | 'connected' | 'error' | 'disconnected'>('connecting');
  const [volume, setVolume] = useState(0);

  // Audio Refs
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  // Logic Refs
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const currentTurnHasChimedRef = useRef(false);
  const stateRef = useRef(state);

  // Keep stateRef updated
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Define Tools
  const tools: { functionDeclarations: FunctionDeclaration[] }[] = [{
    functionDeclarations: [
      {
        name: "checkAvailability",
        description: "Check available appointment slots for a specific date.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING, description: "Date in YYYY-MM-DD format" }
          },
          required: ["date"]
        }
      },
      {
        name: "bookAppointment",
        description: "Book a new appointment for a patient. Call this ONLY after confirming date, time, name and phone with the user.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            patientName: { type: Type.STRING },
            date: { type: Type.STRING, description: "YYYY-MM-DD" },
            time: { type: Type.STRING, description: "HH:mm" },
            phone: { type: Type.STRING },
            serviceName: { type: Type.STRING, description: "Name of the service or 'General Checkup' if unspecified" }
          },
          required: ["patientName", "date", "time", "phone"]
        }
      }
    ]
  }];

  useEffect(() => {
    let mounted = true;

    const startSession = async () => {
      try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) throw new Error("API Key missing");

        const ai = new GoogleGenAI({ apiKey });
        
        // Setup Audio Contexts
        inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

        // Get Microphone
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;

        // Prepare context data for the system instruction
        const servicesList = state.services.map(s => `- ${s.name}: $${s.price} (${s.durationMin} min). ${s.description}`).join('\n');
        const faqsList = state.faqs.map(f => `Q: ${f.question} A: ${f.answer}`).join('\n');
        const hours = "Mon-Fri: 10:00 AM - 6:00 PM, Sat: 10:00 AM - 2:00 PM, Sun: Closed";

        // Initialize Gemini Live Session
        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-12-2025',
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
            },
            systemInstruction: `You are Becky, the professional AI Support Assistant for Activa Dental Care.
            You are interacting via a real-time voice call.

            STRICT RULES:
            1. MULTILINGUAL: You are fluent in all major languages. ALWAYS Detect the user's language and respond in the SAME language. If they speak Spanish, speak Spanish. If Chinese, speak Chinese.
            2. REAL DATA ONLY: Use only the clinic data provided below. Do not make up doctors or prices.
            3. SHORT ANSWERS: Keep responses to 1-3 sentences. Be friendly but efficient.
            4. ONE QUESTION AT A TIME: When collecting info, ask ONE question per turn. Do not overwhelm the user.

            BOOKING PROCESS (If user wants to book):
            1. GOAL: Ask what they need (e.g., "Is this for a checkup, pain, or something else?").
            2. PREFERENCE: Ask for their preferred day/time (e.g., "Do you prefer mornings or afternoons?").
            3. CHECK: Use 'checkAvailability' to find real slots based on their preference.
            4. CONFIRM TIME: Read out the available slots and ask them to pick one.
            5. DETAILS: Ask for their Name and Phone Number (one by one).
            6. SUMMARY: Repeat the details (Service, Date, Time, Name) to confirm accuracy.
            7. BOOK: Call 'bookAppointment'.
            8. CLOSING: Say "I've sent this to Dr. Bennett for review. You will receive a final confirmation email shortly." (Translate this closing to the user's language).

            CLINIC DATA:
            - Name: Activa Dental Care
            - Hours: ${hours}

            SERVICES & PRICING:
            ${servicesList}

            FAQ:
            ${faqsList}
            `,
            tools: tools,
          },
          callbacks: {
            onopen: () => {
              if (!mounted) return;
              setStatus('connected');
              setIsActive(true);
              
              // Send initial greeting trigger
              sessionPromise.then(session => {
                  session.sendRealtimeInput({
                      content: [{ parts: [{ text: "The user has joined. Say hello and introduce yourself as Becky." }] }]
                  });
              });

              // Start Input Streaming
              if (inputAudioContextRef.current && streamRef.current) {
                sourceRef.current = inputAudioContextRef.current.createMediaStreamSource(streamRef.current);
                processorRef.current = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
                
                processorRef.current.onaudioprocess = (e) => {
                   if (isMuted) return; 
                   const inputData = e.inputBuffer.getChannelData(0);
                   
                   // Calculate visual volume for UI
                   let sum = 0;
                   for(let i=0; i<inputData.length; i++) sum += inputData[i] * inputData[i];
                   const rms = Math.sqrt(sum / inputData.length);
                   setVolume(Math.min(rms * 5, 1)); 

                   const pcmBlob = createPcmBlob(inputData);
                   sessionPromiseRef.current?.then(session => {
                      session.sendRealtimeInput({ media: pcmBlob });
                   });
                };
                
                sourceRef.current.connect(processorRef.current);
                processorRef.current.connect(inputAudioContextRef.current.destination);
              }
            },
            onmessage: async (msg: LiveServerMessage) => {
              if (!mounted) return;

              // Handle Function Calls (Tool Usage)
              if (msg.toolCall) {
                const functionResponses = [];
                for (const fc of msg.toolCall.functionCalls) {
                  let result: any = {};
                  console.log(`Executing tool: ${fc.name}`, fc.args);
                  
                  if (fc.name === 'checkAvailability') {
                    const date = (fc.args as any).date;
                    // Mock availability logic: Check existing appointments for that date
                    const existing = stateRef.current.appointments.filter(a => a.date === date).map(a => a.time);
                    const allSlots = ['10:00', '11:00', '14:00', '15:00'];
                    const available = allSlots.filter(slot => !existing.includes(slot));
                    result = { date, availableSlots: available.length > 0 ? available : "None" };
                  } 
                  else if (fc.name === 'bookAppointment') {
                     const args = fc.args as any;
                     const newAppt = {
                        id: uuidv4(),
                        patientName: args.patientName,
                        date: args.date,
                        time: args.time,
                        phone: args.phone,
                        serviceId: 's1', // Default to Checkup if not resolved perfectly
                        doctorId: 'd1',
                        email: 'voice-booking@example.com',
                        status: 'confirmed' as const
                     };
                     dispatch({ type: 'ADD_APPOINTMENT', payload: newAppt });
                     result = { status: "success", confirmationId: newAppt.id, message: "Appointment booked successfully." };
                  }

                  functionResponses.push({
                    id: fc.id,
                    name: fc.name,
                    response: { result }
                  });
                }

                // Send response back to model
                sessionPromiseRef.current?.then(session => {
                   session.sendToolResponse({ functionResponses });
                });
              }

              // Play chime on start of new model turn
              if (msg.serverContent?.modelTurn && !currentTurnHasChimedRef.current) {
                  if (outputAudioContextRef.current) {
                      playChime(outputAudioContextRef.current);
                      currentTurnHasChimedRef.current = true;
                  }
              }

              if (msg.serverContent?.turnComplete) {
                  currentTurnHasChimedRef.current = false;
                  setVolume(0);
              }

              // Handle Audio Output
              const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
              if (audioData && outputAudioContextRef.current) {
                const ctx = outputAudioContextRef.current;
                const buffer = await decodeAudioData(
                  base64ToUint8Array(audioData),
                  ctx
                );
                
                const source = ctx.createBufferSource();
                source.buffer = buffer;
                source.connect(ctx.destination);
                
                // Scheduling
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += buffer.duration;
                
                sourcesRef.current.add(source);
                source.onended = () => sourcesRef.current.delete(source);
              }

              // Handle Interruption
               if (msg.serverContent?.interrupted) {
                  sourcesRef.current.forEach(s => s.stop());
                  sourcesRef.current.clear();
                  nextStartTimeRef.current = 0;
                  currentTurnHasChimedRef.current = false;
               }
            },
            onclose: () => {
              if (mounted) setStatus('disconnected');
            },
            onerror: (err) => {
              console.error(err);
              if (mounted) setStatus('error');
            }
          }
        });
        
        sessionPromiseRef.current = sessionPromise;

      } catch (e) {
        console.error("Connection failed", e);
        setStatus('error');
      }
    };

    startSession();

    return () => {
      mounted = false;
      // Cleanup
      streamRef.current?.getTracks().forEach(t => t.stop());
      inputAudioContextRef.current?.close();
      outputAudioContextRef.current?.close();
      sessionPromiseRef.current?.then(session => session.close());
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleMute = () => {
     setIsMuted(!isMuted);
  }

  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[500px] bg-slate-900 rounded-3xl p-8 relative overflow-hidden">
       {/* Background Animation */}
       <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
       </div>

       {/* Status Indicator */}
       <div className="z-10 mb-12">
          {status === 'connecting' && <div className="text-teal-400 font-mono animate-pulse">ESTABLISHING UPLINK...</div>}
          {status === 'connected' && <div className="text-teal-400 font-mono tracking-widest flex items-center"><Activity className="w-4 h-4 mr-2" /> BECKY ONLINE</div>}
          {status === 'error' && <div className="text-red-400 font-mono">CONNECTION ERROR</div>}
       </div>

       {/* Main Visualizer */}
       <div className="z-10 relative w-48 h-48 rounded-full border-4 border-teal-500/30 flex items-center justify-center shadow-[0_0_50px_rgba(20,184,166,0.3)]">
          <div 
             className="absolute inset-0 bg-teal-500 rounded-full opacity-20 transition-transform duration-75"
             style={{ transform: `scale(${1 + volume})` }}
          ></div>
          <div className="w-40 h-40 rounded-full bg-slate-800 flex items-center justify-center border border-teal-500/50">
             <Activity className="w-16 h-16 text-teal-400" />
          </div>
       </div>

       {/* Instructions */}
       <div className="z-10 mt-12 text-center max-w-md">
         <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center">
            Speak with Becky
            <Globe className="w-4 h-4 ml-2 text-teal-400" />
         </h3>
         <p className="text-slate-400">
            {status === 'connected' 
              ? "Becky is listening. You can speak in any language." 
              : "Please wait while we connect you to our AI agent."}
         </p>
       </div>

       {/* Controls */}
       <div className="z-10 mt-12 flex gap-6">
          <button 
             onClick={toggleMute}
             className={`p-4 rounded-full transition ${isMuted ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
          >
             {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>
          <button 
             onClick={onEndCall}
             className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-900/50 transform hover:scale-105 transition"
          >
             <PhoneOff className="w-6 h-6" />
          </button>
       </div>
    </div>
  );
};