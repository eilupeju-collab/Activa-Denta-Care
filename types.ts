export enum Page {
  HOME = 'HOME',
  BOOKING = 'BOOKING',
  ADMIN = 'ADMIN'
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMin: number;
  icon: string; // lucide icon name
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  qualifications: string[];
  bio: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  text: string;
  rating: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  serviceId: string;
  doctorId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
}

export interface SiteConfig {
  heroTitle: string;
  heroSubtitle: string;
  primaryColor: string; // Tailwind color class prefix e.g., 'teal'
  contactPhone: string;
  contactEmail: string;
  address: string;
}

export interface AppState {
  config: SiteConfig;
  services: Service[];
  doctors: Doctor[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  appointments: Appointment[];
}

export type ActionType = 
  | { type: 'UPDATE_CONFIG'; payload: Partial<SiteConfig> }
  | { type: 'ADD_APPOINTMENT'; payload: Appointment }
  | { type: 'UPDATE_APPOINTMENT_STATUS'; payload: { id: string; status: Appointment['status'] } }
  | { type: 'ADD_SERVICE'; payload: Service }
  | { type: 'UPDATE_SERVICE'; payload: Service }
  | { type: 'REMOVE_SERVICE'; payload: string }
  | { type: 'ADD_FAQ'; payload: FAQ }
  | { type: 'ADD_DOCTOR'; payload: Doctor };

