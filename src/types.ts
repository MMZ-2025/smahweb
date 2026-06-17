/**
 * SmahWeb Core Type Definitions
 * Shared types for frontend and backend configuration
 */

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  fiverrUrl: string;
  results: string;
  tags: string[];
}

export interface ServicePackage {
  id: string;
  title: string;
  price: number;
  description: string;
  deliveryDays: number;
  revisions: number;
  features: string[];
  fiverrUrl: string;
  category: 'web-design' | 'ecommerce' | 'maintenance' | 'seo';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  likes: number;
  comments: BlogComment[];
}

export interface BlogComment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientEmail: string;
  businessName: string;
  date: string;
  timeSlot: string;
  packageId?: string;
  notes?: string;
  fiverrOrderToggle: boolean;
  fiverrUsername?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'onboarded';
  createdAt: string;
}

export interface LeadInquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  message: string;
  fiverrOrderLinked: boolean;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}

export interface StoreOrder {
  id: string;
  clientName: string;
  clientEmail: string;
  packageId: string;
  packageTitle: string;
  amount: number;
  paymentStatus: 'paid' | 'pending' | 'refunded';
  orderStatus: 'pending' | 'in-progress' | 'delivered' | 'completed';
  fiverrUsername?: string;
  fiverrOrderLinked: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  timestamp: string;
  details: string;
  userRole: 'owner' | 'manager' | 'viewer';
  severity: 'low' | 'medium' | 'high';
  ipAddress: string;
}

export interface UserProfile {
  id: string;
  email: string;
  role: 'owner' | 'manager' | 'viewer';
  permissions: string[];
  mfaEnabled: boolean;
  language: 'en' | 'es' | 'fr';
  theme: 'slate-light' | 'slate-dark' | 'neon-sunset';
  notificationConsent: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
  verifiedFiverr: boolean;
}
