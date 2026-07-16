// ============================================================
// Types globaux pour CESEPD
// ============================================================

// --- Services ---
export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  content: string | null;
  icon: string | null;
  image: string | null;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  methodology?: string[];
  tools?: string[];
  use_cases?: string[];
}

// --- Consultants (Équipe) ---
export interface Consultant {
  id: string;
  first_name: string;
  last_name: string;
  slug: string;
  email: string;
  phone: string | null;
  position: string | null;
  biography: string | null;
  image: string | null;
  expertise: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Publications ---
export interface Publication {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  file_path: string | null;
  image: string | null;
  publication_type: string;
  publication_date: string | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- News (Actualités) ---
export interface News {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  image: string | null;
  published_at: string | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Projects (Réalisations) ---
export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  image: string | null;
  location: string | null;
  start_date: string | null;
  end_date: string | null;
  status: 'ongoing' | 'completed' | 'upcoming';
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Trainings (Formations) ---
export interface Training {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  image: string | null;
  start_date: string | null;
  end_date: string | null;
  location: string | null;
  max_participants: number | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Opportunities (Opportunités) ---
export interface Opportunity {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  type: 'job' | 'internship' | 'consultancy' | 'partnership';
  location: string | null;
  deadline: string | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Testimonials (Témoignages) ---
export interface Testimonial {
  id: string;
  name: string;
  position: string | null;
  organization: string | null;
  content: string;
  image: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Partners (Partenaires) ---
export interface Partner {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  website: string | null;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Contact Messages ---
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  service?: string;
  message: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

// --- User / Auth ---
export interface User {
  id: string;
  name: string;
  email: string;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
  roles?: string[];
  permissions?: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// --- Site Settings ---
export interface SiteSettings {
  site_name: string;
  site_description: string;
  logo: string | null;
  favicon: string | null;
  address: string;
  phone: string;
  email: string;
  whatsapp: string | null;
  social_links: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    youtube?: string;
  };
  stats: {
    years_experience: number;
    projects_completed: number;
    consultants: number;
    countries: number;
  };
}