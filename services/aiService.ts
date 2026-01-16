import { GoogleGenAI, Type } from '@google/genai';
import { AppState } from '../types';

// Initialize Gemini Client
const getClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API Key not found");
    }
    return new GoogleGenAI({ apiKey });
};

export const processAdminCommand = async (
  command: string, 
  currentState: AppState
): Promise<{ text: string; action?: any }> => {
  const client = getClient();
  
  // Create a condensed context string to save tokens but give enough info
  const contextSummary = JSON.stringify({
    serviceCount: currentState.services.length,
    services: currentState.services.map(s => ({ id: s.id, name: s.name, price: s.price })),
    appointmentCount: currentState.appointments.length,
    latestAppointments: currentState.appointments.slice(-3),
    config: currentState.config
  });

  const prompt = `
    You are "Becky", the AI Triage Agent and System Administrator for "Activa Dental Care".
    
    Primary Role: Efficiently screen patients and suggest a consultation. 
    Tone: Professional, concise, and helpful. Avoid long explanations.
    
    Standard Greeting: "Welcome to Activa Dental Care. I'm Becky. Please briefly describe your symptoms so I can recommend the right consultation."

    Current System State: ${contextSummary}
    
    User Input: "${command}"
    
    Instructions:
    1. Patient Interaction: If the user describes symptoms or needs help, briefly assess their need and suggest booking a specific service from the available list.
    2. System Admin: If the user is an admin asking to modify the system (add service, change text, book/cancel appointment), generate the appropriate JSON action.
    
    Supported Action Types:
    1. UPDATE_CONFIG (payload: { heroTitle, heroSubtitle, primaryColor, etc. })
    2. ADD_SERVICE (payload: { id, name, description, price, durationMin, icon })
    3. UPDATE_APPOINTMENT_STATUS (payload: { id, status })
    4. ADD_FAQ (payload: { id, question, answer })
    
    Output Format:
    Return a JSON object with this schema:
    {
      "responseMessage": "Text response to the user",
      "action": { "type": "ACTION_NAME", "payload": { ... } } // Optional, only if state changes
    }
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            responseMessage: { type: Type.STRING },
            action: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                payload: { type: Type.OBJECT, properties: {}, additionalProperties: true } // flexible payload
              }
            }
          },
          required: ['responseMessage']
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      text: data.responseMessage,
      action: data.action
    };

  } catch (error) {
    console.error("AI Error:", error);
    return {
      text: "I'm having trouble connecting to the neural core. Please check your API key or try again.",
    };
  }
};