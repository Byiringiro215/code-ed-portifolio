// Navigation Types
export interface NavigationLink {
  href: string;
  label: string;
}

// Service Types
export interface Service {
  id: number;
  title: string;
  description: string;
}

// What We Do Service Types
export interface WhatWeDoService {
  number: string;
  title: string;
  description: string;
}

// Project Types
export interface UpcomingProject {
  id: number;
  title: string;
  description: string;
  status: string;
  progress: number;
}

// Team Member Types
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  experience: string;
}

// Partner Types
export interface Partner {
  id: number;
  name: string;
  logo: string;
}

// Footer Data Types
export interface FooterData {
  product: string[];
  information: string[];
  termsPolicy: string[];
}

// Social Link Types
export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}
