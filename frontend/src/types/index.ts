// ---------- Generic API ----------

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

// ---------- Auth ----------

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
  permissions: string[];
  email_verified_at?: string;
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

// ---------- Services ----------

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon?: string;
  image?: string;
  summary?: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Consultants ----------

export interface Consultant {
  id: string;
  name: string;
  slug: string;
  title: string;
  bio: string;
  photo?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  expertise: string[];
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Publications ----------

export interface Publication {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  file?: string;
  cover_image?: string;
  type: 'rapport' | 'article' | 'etude' | 'brochure';
  published_at?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- News ----------

export interface News {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  cover_image?: string;
  category?: string;
  published_at?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Projects ----------

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  cover_image?: string;
  client?: string;
  location?: string;
  start_date?: string;
  end_date?: string;
  status: 'ongoing' | 'completed' | 'upcoming';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Trainings ----------

export interface Training {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  cover_image?: string;
  trainer?: string;
  duration?: string;
  mode: 'presentiel' | 'en_ligne' | 'hybride';
  start_date?: string;
  end_date?: string;
  price?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Opportunities ----------

export type OpportunityType = 'emploi' | 'stage' | 'consultance' | 'partenariat';
export type OpportunityStatus = 'ouverte' | 'fermee' | 'pourvue';

export interface Opportunity {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  type: OpportunityType;
  location?: string;
  deadline?: string;
  status: OpportunityStatus;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Testimonials ----------

export interface Testimonial {
  id: string;
  name: string;
  title?: string;
  company?: string;
  content: string;
  photo?: string;
  rating?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Partners ----------

export interface Partner {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  website?: string;
  description?: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---------- Gallery ----------

export interface Gallery {
  id: string;
  title: string;
  slug: string;
  description?: string;
  cover_image?: string;
  is_active: boolean;
  items?: GalleryItem[];
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  caption?: string;
  order: number;
}

// ---------- Contact ----------

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// ---------- Settings / General ----------

export interface SiteSettings {
  id: string;
  site_name: string;
  site_description: string;
  logo?: string;
  favicon?: string;
  email: string;
  phone?: string;
  address?: string;
  social_links?: Record<string, string>;
  created_at: string;
  updated_at: string;
}

export interface SeoData {
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  og_image?: string;
}

// ---------- Media ----------

export interface Media {
  id: string;
  name: string;
  file_name: string;
  mime_type: string;
  size: number;
  url: string;
  thumbnail_url?: string;
  created_at: string;
}

// ---------- Dashboard / Stats ----------

export interface DashboardStats {
  total_services: number;
  total_consultants: number;
  total_publications: number;
  total_news: number;
  total_projects: number;
  total_trainings: number;
  total_opportunities: number;
  total_contacts: number;
  recent_contacts: ContactFormData[];
}