export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  price: string;
  timeline: string;
  popularity: "High" | "Medium" | "Low";
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  date: string;
  status: string; // "New" | "Contacted" | "Completed"
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  documents: string[];
  status: string; // "Pending" | "Confirmed" | "Completed" | "Cancelled"
  paidAmount: number;
}

export interface UploadedDoc {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedBy: string;
  date: string;
  category: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  gstin: string;
  pan: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  officeHours: string;
  socialLinks: {
    linkedin: string;
    twitter: string;
    facebook: string;
    youtube: string;
  };
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  savedTax?: string;
}
