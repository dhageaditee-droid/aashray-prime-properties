import { z } from "zod";
import { isValidHttpOrRelativeUrl, sanitizeString } from "@/lib/utils";

const safeText = (max = 500) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => sanitizeString(v));

const safeUrl = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => isValidHttpOrRelativeUrl(v), { message: "Must be a valid http(s) or relative URL" });

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
  password: z.string().min(6, "Password is required").max(128),
});

export const floorPlanSchema = z.object({
  label: safeText(120).refine((v) => v.length > 0, "Floor plan label is required"),
  areaSqFt: z.coerce.number().min(0).max(1000000).optional(),
  imageUrl: safeUrl.refine((v) => v.length > 0, "Floor plan image is required"),
});

export const propertyInputSchema = z.object({
  title: safeText(160).refine((v) => v.length >= 3, "Property title must be at least 3 characters"),
  slug: safeText(180).optional(),
  category: safeText(80).refine((v) => v.length > 0, "Category is required"),
  listingType: z.enum(["buy", "rent"]).default("buy"),
  status: z.enum(["available", "sold", "rented", "upcoming"]).default("available"),
  location: safeText(160).refine((v) => v.length >= 2, "Location is required"),
  areaName: safeText(120).refine((v) => v.length >= 2, "Nashik locality is required"),
  address: safeText(300).optional().default(""),
  price: z.coerce.number().min(0, "Price cannot be negative").max(100000000000),
  priceDisplay: safeText(80).optional().default(""),
  priceNegotiable: z.boolean().optional().default(false),
  bedrooms: z.coerce.number().int().min(0).max(25).default(0),
  bathrooms: z.coerce.number().int().min(0).max(25).default(0),
  carpetAreaSqFt: z.coerce.number().min(0).max(1000000).default(0),
  builtUpAreaSqFt: z.coerce.number().min(0).max(1000000).optional(),
  facing: safeText(60).optional().default(""),
  floor: safeText(60).optional().default(""),
  totalFloors: z.coerce.number().int().min(0).max(200).optional(),
  parking: safeText(80).optional().default(""),
  furnishing: z.enum(["Unfurnished", "Semi-furnished", "Fully furnished"]).optional(),
  possession: safeText(80).optional().default(""),
  reraId: safeText(100).optional().default(""),
  featured: z.boolean().optional().default(false),
  exclusive: z.boolean().optional().default(false),
  description: safeText(5000).refine(
    (v) => v.length >= 10,
    "Description must be at least 10 characters"
  ),
  amenities: z.array(safeText(80)).max(50).optional().default([]),
  images: z.array(safeUrl).max(30).optional().default([]),
  floorPlans: z.array(floorPlanSchema).max(15).optional().default([]),
  latitude: z.coerce.number().min(-90).max(90).optional(),
  longitude: z.coerce.number().min(-180).max(180).optional(),
  mapEmbedUrl: safeText(1200).optional().default(""),
});

export const categoryInputSchema = z.object({
  name: safeText(80).refine((v) => v.length >= 2, "Category name is required"),
  slug: safeText(100).optional(),
  tagline: safeText(120).optional().default(""),
  badge: safeText(80).optional().default(""),
  description: safeText(600).optional().default(""),
  highlights: z.array(safeText(160)).max(8).optional().default([]),
  image: safeUrl.optional().default(""),
  order: z.coerce.number().int().min(0).max(999).optional().default(0),
  active: z.boolean().optional().default(true),
});

export const enquiryInputSchema = z.object({
  type: z.enum(["general", "property", "site-visit", "rental"]).default("general"),
  name: safeText(120).refine((v) => v.length >= 2, "Please enter your full name"),
  phone: safeText(25).refine(
    (v) => v.replace(/[^\d]/g, "").length >= 10,
    "Please enter a valid 10-digit mobile / WhatsApp number"
  ),
  email: z
    .string()
    .trim()
    .max(160)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email")
    .optional()
    .default(""),
  propertyId: safeText(100).optional(),
  propertyTitle: safeText(200).optional(),
  requirement: safeText(120).optional(),
  budget: safeText(120).optional(),
  preferredArea: safeText(120).optional(),
  preferredDate: safeText(40).optional(),
  preferredTime: safeText(40).optional(),
  message: safeText(2000).optional(),
  rentalDetails: z
    .object({
      propertyType: safeText(60).optional(),
      bhk: safeText(40).optional(),
      moveIn: safeText(60).optional(),
      occupants: safeText(60).optional(),
      furnishing: safeText(60).optional(),
    })
    .optional(),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "scheduled", "closed"]).optional(),
  adminNotes: safeText(2000).optional(),
});

export const leadInputSchema = z.object({
  source: z
    .enum(["partner-application", "rental-concierge", "manual"])
    .default("partner-application"),
  name: safeText(120).refine((v) => v.length >= 2, "Please enter your full name"),
  phone: safeText(25).refine(
    (v) => v.replace(/[^\d]/g, "").length >= 10,
    "Please enter a valid 10-digit phone / WhatsApp number"
  ),
  email: z
    .string()
    .trim()
    .max(160)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email")
    .optional()
    .default(""),
  role: safeText(100).optional(),
  experience: safeText(80).optional(),
  area: safeText(120).optional(),
  message: safeText(2000).optional(),
});

export const leadUpdateSchema = z.object({
  status: z.enum(["new", "reviewed", "approved", "archived"]).optional(),
  adminNotes: safeText(2000).optional(),
});

export const testimonialInputSchema = z.object({
  clientName: safeText(100).refine((v) => v.length >= 2, "Client name is required"),
  location: safeText(120).optional().default(""),
  propertyType: safeText(100).optional().default(""),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  quote: safeText(1500).refine((v) => v.length >= 10, "Review text must be at least 10 characters"),
  published: z.boolean().optional().default(true),
});

export const siteSettingsUpdateSchema = z.object({
  companyName: safeText(120).optional(),
  tagline: safeText(160).optional(),
  shortDescription: safeText(1000).optional(),
  heroHeading: safeText(140).optional(),
  heroSubtitle: safeText(240).optional(),
  heroKicker: safeText(160).optional(),
  heroImage: safeUrl.optional(),
  logoUrl: safeUrl.optional(),
  founderName: safeText(120).optional(),
  founderTitle: safeText(160).optional(),
  founderImage: safeUrl.optional(),
  founderBio: safeText(2000).optional(),
  founderHighlights: z.array(safeText(200)).max(8).optional(),
  aboutIntro: safeText(1500).optional(),
  vision: safeText(1000).optional(),
  mission: safeText(1000).optional(),
  values: z
    .array(
      z.object({
        title: safeText(100),
        description: safeText(400),
      })
    )
    .max(12)
    .optional(),
  city: safeText(80).optional(),
  state: safeText(80).optional(),
  country: safeText(80).optional(),
  officeAddress: safeText(400).optional(),
  phone: safeText(40).optional(),
  whatsappNumber: safeText(30).optional(),
  email: z
    .string()
    .trim()
    .max(160)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email")
    .optional(),
  reraNumber: safeText(100).optional(),
  instagramHandle: safeText(80).optional(),
  instagramUrl: safeUrl.optional(),
  facebookUrl: safeUrl.optional(),
  linkedinUrl: safeUrl.optional(),
  youtubeUrl: safeUrl.optional(),
  googleMapsEmbedUrl: safeText(1200).optional(),
  seoTitle: safeText(160).optional(),
  seoDescription: safeText(320).optional(),
  serviceAreas: z.array(safeText(80)).max(50).optional(),
});
