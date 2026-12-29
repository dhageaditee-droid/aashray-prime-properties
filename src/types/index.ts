export type ListingType = "buy" | "rent";

export type PropertyStatus = "available" | "sold" | "rented" | "upcoming";

export interface CategoryRecord {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  highlights: string[];
  image: string;
  order: number;
  active: boolean;
}

export interface FloorPlan {
  label: string;
  areaSqFt?: number;
  imageUrl: string;
}

export interface PropertyRecord {
  id: string;
  slug: string;
  title: string;
  category: string; // matches CategoryRecord.slug
  listingType: ListingType;
  status: PropertyStatus;
  location: string; // e.g., Gangapur Road, Nashik
  areaName: string; // normalized Nashik locality
  address?: string;
  price: number; // in INR
  priceDisplay?: string; // optional formatted override e.g. "₹85 Lakh Onwards"
  priceNegotiable: boolean;
  bedrooms: number;
  bathrooms: number;
  carpetAreaSqFt: number;
  builtUpAreaSqFt?: number;
  facing?: string;
  floor?: string;
  totalFloors?: number;
  parking?: string;
  furnishing?: "Unfurnished" | "Semi-furnished" | "Fully furnished";
  possession?: string;
  reraId?: string;
  featured: boolean;
  exclusive: boolean;
  description: string;
  amenities: string[];
  images: string[];
  floorPlans: FloorPlan[];
  latitude?: number;
  longitude?: number;
  mapEmbedUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type EnquiryStatus = "new" | "contacted" | "scheduled" | "closed";

export type EnquiryType = "general" | "property" | "site-visit" | "rental";

export interface EnquiryRecord {
  id: string;
  type: EnquiryType;
  name: string;
  phone: string;
  email?: string;
  propertyId?: string;
  propertyTitle?: string;
  requirement?: string;
  budget?: string;
  preferredArea?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  rentalDetails?: {
    propertyType?: string;
    bhk?: string;
    moveIn?: string;
    occupants?: string;
    furnishing?: string;
  };
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export type LeadStatus = "new" | "reviewed" | "approved" | "archived";

export interface LeadRecord {
  id: string;
  source: "partner-application" | "rental-concierge" | "manual";
  name: string;
  phone: string;
  email?: string;
  role?: string; // Channel Partner, Broker, Real Estate Consultant
  experience?: string; // Fresher / New, 1-3 years, 3-5 years, 5+ years
  area?: string;
  message?: string;
  status: LeadStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TestimonialRecord {
  id: string;
  clientName: string;
  location?: string;
  propertyType?: string;
  rating: number; // 1-5
  quote: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  shortDescription: string;
  heroHeading: string;
  heroSubtitle: string;
  heroKicker: string;
  heroImage: string;
  logoUrl: string;
  founderName: string;
  founderTitle: string;
  founderImage: string;
  founderBio: string;
  founderHighlights: string[];
  aboutIntro: string;
  vision: string;
  mission: string;
  values: { title: string; description: string }[];
  city: string;
  state: string;
  country: string;
  officeAddress: string; // Empty until configured by admin
  phone: string; // Empty until configured by admin
  whatsappNumber: string; // Digits only with country code e.g. 9198XXXXXXXX — empty until configured
  email: string; // Empty until configured by admin
  reraNumber: string; // Optional
  instagramHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  googleMapsEmbedUrl: string; // Empty defaults to Nashik city map
  seoTitle: string;
  seoDescription: string;
  serviceAreas: string[];
  updatedAt: string;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: "admin";
  createdAt: string;
}

export interface DashboardAnalytics {
  totalProperties: number;
  availableProperties: number;
  featuredProperties: number;
  exclusiveProperties: number;
  totalCategories: number;
  totalEnquiries: number;
  newEnquiries: number;
  scheduledVisits: number;
  totalLeads: number;
  newLeads: number;
  publishedTestimonials: number;
  recentEnquiries: EnquiryRecord[];
  recentProperties: PropertyRecord[];
  propertiesByCategory: { category: string; count: number }[];
  storageMode: "mongodb" | "local-json";
}
