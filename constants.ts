import { AppState } from './types';

export const INITIAL_STATE: AppState = {
  config: {
    heroTitle: "Expert Dental Care for Your Family",
    heroSubtitle: "Experience modern dentistry with a gentle touch. From routine checkups to cosmetic makeovers, we are here to make you smile.",
    primaryColor: "teal",
    contactPhone: "(555) 123-4567",
    contactEmail: "hello@activadental.com",
    address: "123 Smile Boulevard, Dental City, CA 90210"
  },
  services: [
    {
      id: "s1",
      name: "General Checkup & Cleaning",
      description: "Comprehensive oral exam, digital X-rays, and professional hygiene cleaning.",
      price: 150,
      durationMin: 60,
      icon: "Stethoscope"
    },
    {
      id: "s2",
      name: "Teeth Whitening",
      description: "Professional LED whitening treatment for a brighter smile in one visit.",
      price: 350,
      durationMin: 90,
      icon: "Sparkles"
    },
    {
      id: "s3",
      name: "Dental Implants",
      description: "Permanent solution for missing teeth with medical-grade titanium implants.",
      price: 2500,
      durationMin: 120,
      icon: "Anchor"
    },
    {
      id: "s4",
      name: "Pediatric Dentistry",
      description: "Gentle care designed specifically for children and teens.",
      price: 120,
      durationMin: 45,
      icon: "Smile"
    }
  ],
  doctors: [
    {
      id: "d1",
      name: "Dr. Sarah Bennett",
      role: "Lead Dentist",
      qualifications: ["DDS, Harvard School of Dental Medicine", "Member of ADA"],
      bio: "Dr. Bennett has over 15 years of experience in restorative and cosmetic dentistry, focusing on patient comfort.",
      imageUrl: "https://picsum.photos/id/64/300/300"
    },
    {
      id: "d2",
      name: "Dr. James Chen",
      role: "Orthodontist",
      qualifications: ["DMD, UCSF", "Certified Invisalign Provider"],
      bio: "Specializing in alignment and bite correction, Dr. Chen creates perfect smiles for patients of all ages.",
      imageUrl: "https://picsum.photos/id/91/300/300"
    }
  ],
  testimonials: [
    {
      id: "t1",
      patientName: "Emily R.",
      text: "The most comfortable dental experience I've ever had. Dr. Bennett is amazing!",
      rating: 5
    },
    {
      id: "t2",
      patientName: "Michael T.",
      text: "State-of-the-art facility and very friendly staff. Highly recommended.",
      rating: 5
    }
  ],
  faqs: [
    {
      id: "f1",
      question: "Do you accept insurance?",
      answer: "Yes, we work with most major PPO dental insurance providers. Please contact us to verify your specific plan."
    },
    {
      id: "f2",
      question: "What should I bring to my first visit?",
      answer: "Please bring your ID, insurance card, and any previous dental records or X-rays if available."
    }
  ],
  appointments: [
    {
      id: "a1",
      patientName: "Alice Johnson",
      email: "alice@example.com",
      phone: "555-987-6543",
      serviceId: "s1",
      doctorId: "d1",
      date: "2023-11-15",
      time: "10:00",
      status: "confirmed"
    },
    {
      id: "a2",
      patientName: "Bob Smith",
      email: "bob@example.com",
      phone: "555-555-5555",
      serviceId: "s2",
      doctorId: "d2",
      date: "2023-11-16",
      time: "14:00",
      status: "pending"
    }
  ]
};