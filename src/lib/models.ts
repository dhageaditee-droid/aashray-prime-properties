import mongoose, { Schema, type Model } from "mongoose";
import type {
  AdminUserRecord,
  CategoryRecord,
  EnquiryRecord,
  LeadRecord,
  PropertyRecord,
  SiteSettings,
  TestimonialRecord,
} from "@/types";

const FloorPlanSchema = new Schema(
  {
    label: { type: String, required: true },
    areaSqFt: { type: Number },
    imageUrl: { type: String, required: true },
  },
  { _id: false }
);

const PropertySchema = new Schema<PropertyRecord>(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    listingType: { type: String, enum: ["buy", "rent"], default: "buy", index: true },
    status: {
      type: String,
      enum: ["available", "sold", "rented", "upcoming"],
      default: "available",
      index: true,
    },
    location: { type: String, required: true },
    areaName: { type: String, required: true, index: true },
    address: { type: String, default: "" },
    price: { type: Number, required: true, default: 0, index: true },
    priceDisplay: { type: String, default: "" },
    priceNegotiable: { type: Boolean, default: false },
    bedrooms: { type: Number, default: 0, index: true },
    bathrooms: { type: Number, default: 0 },
    carpetAreaSqFt: { type: Number, default: 0 },
    builtUpAreaSqFt: { type: Number },
    facing: { type: String, default: "" },
    floor: { type: String, default: "" },
    totalFloors: { type: Number },
    parking: { type: String, default: "" },
    furnishing: {
      type: String,
      enum: ["Unfurnished", "Semi-furnished", "Fully furnished"],
    },
    possession: { type: String, default: "" },
    reraId: { type: String, default: "" },
    featured: { type: Boolean, default: false, index: true },
    exclusive: { type: Boolean, default: false, index: true },
    description: { type: String, required: true },
    amenities: { type: [String], default: [] },
    images: { type: [String], default: [] },
    floorPlans: { type: [FloorPlanSchema], default: [] },
    latitude: { type: Number },
    longitude: { type: Number },
    mapEmbedUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

const CategorySchema = new Schema<CategoryRecord>(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    tagline: { type: String, default: "" },
    badge: { type: String, default: "" },
    description: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    image: { type: String, default: "" },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const EnquirySchema = new Schema<EnquiryRecord>(
  {
    id: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: ["general", "property", "site-visit", "rental"],
      default: "general",
    },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    propertyId: { type: String },
    propertyTitle: { type: String },
    requirement: { type: String },
    budget: { type: String },
    preferredArea: { type: String },
    preferredDate: { type: String },
    preferredTime: { type: String },
    message: { type: String },
    rentalDetails: {
      type: {
        propertyType: String,
        bhk: String,
        moveIn: String,
        occupants: String,
        furnishing: String,
      },
      _id: false,
    },
    status: {
      type: String,
      enum: ["new", "contacted", "scheduled", "closed"],
      default: "new",
      index: true,
    },
    adminNotes: { type: String, default: "" },
  },
  { timestamps: true }
);

const LeadSchema = new Schema<LeadRecord>(
  {
    id: { type: String, required: true, unique: true },
    source: {
      type: String,
      enum: ["partner-application", "rental-concierge", "manual"],
      default: "manual",
    },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    role: { type: String },
    experience: { type: String },
    area: { type: String },
    message: { type: String },
    status: {
      type: String,
      enum: ["new", "reviewed", "approved", "archived"],
      default: "new",
      index: true,
    },
    adminNotes: { type: String, default: "" },
  },
  { timestamps: true }
);

const TestimonialSchema = new Schema<TestimonialRecord>(
  {
    id: { type: String, required: true, unique: true },
    clientName: { type: String, required: true },
    location: { type: String, default: "" },
    propertyType: { type: String, default: "" },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    quote: { type: String, required: true },
    published: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

const SiteSettingsSchema = new Schema<SiteSettings & { key: string }>(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    companyName: String,
    tagline: String,
    shortDescription: String,
    heroHeading: String,
    heroSubtitle: String,
    heroKicker: String,
    heroImage: String,
    logoUrl: String,
    founderName: String,
    founderTitle: String,
    founderImage: String,
    founderBio: String,
    founderHighlights: [String],
    aboutIntro: String,
    vision: String,
    mission: String,
    values: [{ title: String, description: String, _id: false }],
    city: String,
    state: String,
    country: String,
    officeAddress: String,
    phone: String,
    whatsappNumber: String,
    email: String,
    reraNumber: String,
    instagramHandle: String,
    instagramUrl: String,
    facebookUrl: String,
    linkedinUrl: String,
    youtubeUrl: String,
    googleMapsEmbedUrl: String,
    seoTitle: String,
    seoDescription: String,
    serviceAreas: [String],
  },
  { timestamps: true }
);

const AdminUserSchema = new Schema<AdminUserRecord>(
  {
    id: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
  },
  { timestamps: true }
);

export const PropertyModel: Model<PropertyRecord> =
  mongoose.models.Property || mongoose.model<PropertyRecord>("Property", PropertySchema);

export const CategoryModel: Model<CategoryRecord> =
  mongoose.models.Category || mongoose.model<CategoryRecord>("Category", CategorySchema);

export const EnquiryModel: Model<EnquiryRecord> =
  mongoose.models.Enquiry || mongoose.model<EnquiryRecord>("Enquiry", EnquirySchema);

export const LeadModel: Model<LeadRecord> =
  mongoose.models.Lead || mongoose.model<LeadRecord>("Lead", LeadSchema);

export const TestimonialModel: Model<TestimonialRecord> =
  mongoose.models.Testimonial || mongoose.model<TestimonialRecord>("Testimonial", TestimonialSchema);

export const SiteSettingsModel: Model<SiteSettings & { key: string }> =
  mongoose.models.SiteSettings ||
  mongoose.model<SiteSettings & { key: string }>("SiteSettings", SiteSettingsSchema);

export const AdminUserModel: Model<AdminUserRecord> =
  mongoose.models.AdminUser || mongoose.model<AdminUserRecord>("AdminUser", AdminUserSchema);
