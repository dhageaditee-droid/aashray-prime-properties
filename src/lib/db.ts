import crypto from "crypto";
import fs from "fs";
import os from "os";
import path from "path";
import mongoose from "mongoose";
import { DEFAULT_CATEGORIES, DEFAULT_SITE_SETTINGS } from "@/config/siteConfig";
import { hashPassword } from "@/lib/auth";
import {
  AdminUserModel,
  CategoryModel,
  EnquiryModel,
  LeadModel,
  PropertyModel,
  SiteSettingsModel,
  TestimonialModel,
} from "@/lib/models";
import { escapeRegex, slugify } from "@/lib/utils";
import type {
  AdminUserRecord,
  CategoryRecord,
  DashboardAnalytics,
  EnquiryRecord,
  LeadRecord,
  ListingType,
  PropertyRecord,
  SiteSettings,
  TestimonialRecord,
} from "@/types";

export interface PropertyFilter {
  q?: string;
  category?: string;
  listingType?: ListingType | "all";
  area?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  featured?: boolean;
  exclusive?: boolean;
  status?: string;
  sort?: "newest" | "price-asc" | "price-desc" | "area-desc";
}

interface LocalStoreData {
  properties: PropertyRecord[];
  categories: CategoryRecord[];
  enquiries: EnquiryRecord[];
  leads: LeadRecord[];
  testimonials: TestimonialRecord[];
  settings: SiteSettings;
  adminUsers: AdminUserRecord[];
}

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.LAMBDA_TASK_ROOT
);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), "aashray-data")
  : path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

const globalForDb = globalThis as unknown as {
  mongooseConn?: Promise<typeof mongoose> | null;
  seededMongo?: boolean;
  seededLocal?: boolean;
  memoryStore?: LocalStoreData | null;
};

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim() || "";
  return uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://");
}

export function getStorageMode(): "mongodb" | "local-json" {
  return isMongoConfigured() ? "mongodb" : "local-json";
}

async function connectMongo(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI!.trim();
  if (!globalForDb.mongooseConn) {
    globalForDb.mongooseConn = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
      })
      .catch((err) => {
        globalForDb.mongooseConn = null;
        throw err;
      });
  }
  const conn = await globalForDb.mongooseConn;
  if (!globalForDb.seededMongo) {
    globalForDb.seededMongo = true;
    await seedMongoDefaults();
  }
  return conn;
}

async function getInitialAdminSeed(): Promise<AdminUserRecord> {
  const email = (process.env.ADMIN_EMAIL || "admin@aashrayprime.local").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "AashrayAdmin@2026";
  const name = process.env.ADMIN_NAME || "Aniket Jadhav";
  const passwordHash = await hashPassword(password);
  return {
    id: "admin-primary",
    email,
    name,
    passwordHash,
    role: "admin",
    createdAt: new Date().toISOString(),
  };
}

async function seedMongoDefaults(): Promise<void> {
  const settingsExists = await SiteSettingsModel.findOne({ key: "primary" }).lean();
  if (!settingsExists) {
    await SiteSettingsModel.create({ key: "primary", ...DEFAULT_SITE_SETTINGS });
  }

  const catCount = await CategoryModel.countDocuments();
  if (catCount === 0) {
    await CategoryModel.insertMany(DEFAULT_CATEGORIES);
  }

  const adminCount = await AdminUserModel.countDocuments();
  if (adminCount === 0) {
    const seedAdmin = await getInitialAdminSeed();
    await AdminUserModel.create(seedAdmin);
  }
}

async function createDefaultLocalStore(): Promise<LocalStoreData> {
  const seedAdmin = await getInitialAdminSeed();
  return {
    properties: [], // Zero fake listings — genuine properties added via Admin Dashboard
    categories: DEFAULT_CATEGORIES,
    enquiries: [],
    leads: [],
    testimonials: [], // Zero fake reviews — genuine reviews added via Admin Dashboard
    settings: DEFAULT_SITE_SETTINGS,
    adminUsers: [seedAdmin],
  };
}

async function readLocalStore(): Promise<LocalStoreData> {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const initial = globalForDb.memoryStore || (await createDefaultLocalStore());
      globalForDb.memoryStore = initial;
      writeLocalStoreSync(initial);
      globalForDb.seededLocal = true;
      return initial;
    }

    const raw = fs.readFileSync(STORE_PATH, "utf-8").replace(/^\uFEFF/, "");
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    const data: LocalStoreData = {
      properties: Array.isArray(parsed.properties) ? parsed.properties : [],
      categories:
        Array.isArray(parsed.categories) && parsed.categories.length > 0
          ? parsed.categories
          : DEFAULT_CATEGORIES,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : [],
      settings: { ...DEFAULT_SITE_SETTINGS, ...(parsed.settings || {}) },
      adminUsers: Array.isArray(parsed.adminUsers) ? parsed.adminUsers : [],
    };

    if (data.adminUsers.length === 0) {
      data.adminUsers.push(await getInitialAdminSeed());
      writeLocalStoreSync(data);
    }
    globalForDb.memoryStore = data;
    return data;
  } catch (err) {
    console.warn("[db] Local store unavailable, using in-memory fallback:", err);
    if (!globalForDb.memoryStore) {
      globalForDb.memoryStore = await createDefaultLocalStore();
    }
    return globalForDb.memoryStore;
  }
}

function writeLocalStoreSync(data: LocalStoreData): void {
  globalForDb.memoryStore = data;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${STORE_PATH}.${crypto.randomUUID()}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tmpPath, STORE_PATH);
  } catch (err) {
    console.warn("[db] Could not persist store to disk (keeping in memory):", err);
  }
}

function stripMongoMeta<T extends object>(doc: T): T {
  const copy = { ...(doc as Record<string, unknown>) };
  delete copy._id;
  delete copy.__v;
  delete copy.key;
  if (copy.createdAt instanceof Date) copy.createdAt = copy.createdAt.toISOString();
  if (copy.updatedAt instanceof Date) copy.updatedAt = copy.updatedAt.toISOString();
  return copy as T;
}

function makeUniqueSlug(base: string, existingSlugs: string[]): string {
  const clean = slugify(base) || `property-${Date.now()}`;
  let candidate = clean;
  let counter = 2;
  const set = new Set(existingSlugs);
  while (set.has(candidate)) {
    candidate = `${clean}-${counter}`;
    counter += 1;
  }
  return candidate;
}

// ============================================================
// SITE SETTINGS
// ============================================================
export async function getSiteSettings(): Promise<SiteSettings> {
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const doc = await SiteSettingsModel.findOne({ key: "primary" }).lean();
      if (!doc) return DEFAULT_SITE_SETTINGS;
      return { ...DEFAULT_SITE_SETTINGS, ...stripMongoMeta(doc) } as SiteSettings;
    } catch (err) {
      console.warn("[db] MongoDB unavailable for getSiteSettings, using fallback:", err);
    }
  }
  const store = await readLocalStore();
  return store.settings;
}

export async function updateSiteSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const updatedAt = new Date().toISOString();
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await SiteSettingsModel.findOneAndUpdate(
      { key: "primary" },
      { $set: { ...patch, updatedAt } },
      { new: true, upsert: true }
    ).lean();
    return { ...DEFAULT_SITE_SETTINGS, ...stripMongoMeta(doc!) } as SiteSettings;
  }
  const store = await readLocalStore();
  store.settings = { ...store.settings, ...patch, updatedAt };
  writeLocalStoreSync(store);
  return store.settings;
}

// ============================================================
// ADMIN AUTH
// ============================================================
export async function findAdminByEmail(email: string): Promise<AdminUserRecord | null> {
  const normalized = email.toLowerCase().trim();
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await AdminUserModel.findOne({ email: normalized }).lean();
    return doc ? (stripMongoMeta(doc) as AdminUserRecord) : null;
  }
  const store = await readLocalStore();
  return store.adminUsers.find((u) => u.email.toLowerCase() === normalized) || null;
}

// ============================================================
// CATEGORIES
// ============================================================
export async function getCategories(includeInactive = false): Promise<CategoryRecord[]> {
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const filter = includeInactive ? {} : { active: true };
      const docs = await CategoryModel.find(filter).sort({ order: 1, name: 1 }).lean();
      return docs.map((d) => stripMongoMeta(d) as CategoryRecord);
    } catch (err) {
      console.warn("[db] MongoDB unavailable for getCategories, using fallback:", err);
    }
  }
  const store = await readLocalStore();
  return store.categories
    .filter((c) => includeInactive || c.active)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export async function createCategory(
  input: Omit<CategoryRecord, "id" | "slug"> & { slug?: string }
): Promise<CategoryRecord> {
  if (isMongoConfigured()) {
    await connectMongo();
    const existing = await CategoryModel.find({}, { slug: 1 }).lean();
    const slug = makeUniqueSlug(
      input.slug || input.name,
      existing.map((e) => e.slug)
    );
    const created = await CategoryModel.create({
      ...input,
      id: `cat-${crypto.randomUUID().slice(0, 8)}`,
      slug,
    });
    return stripMongoMeta(created.toObject()) as CategoryRecord;
  }
  const store = await readLocalStore();
  const slug = makeUniqueSlug(
    input.slug || input.name,
    store.categories.map((c) => c.slug)
  );
  const record: CategoryRecord = {
    ...input,
    id: `cat-${crypto.randomUUID().slice(0, 8)}`,
    slug,
  };
  store.categories.push(record);
  writeLocalStoreSync(store);
  return record;
}

export async function updateCategory(
  id: string,
  patch: Partial<CategoryRecord>
): Promise<CategoryRecord | null> {
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await CategoryModel.findOneAndUpdate({ id }, { $set: patch }, { new: true }).lean();
    return doc ? (stripMongoMeta(doc) as CategoryRecord) : null;
  }
  const store = await readLocalStore();
  const idx = store.categories.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  store.categories[idx] = { ...store.categories[idx], ...patch, id };
  writeLocalStoreSync(store);
  return store.categories[idx];
}

export async function deleteCategory(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    await connectMongo();
    const res = await CategoryModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = await readLocalStore();
  const next = store.categories.filter((c) => c.id !== id);
  if (next.length === store.categories.length) return false;
  store.categories = next;
  writeLocalStoreSync(store);
  return true;
}

// ============================================================
// PROPERTIES
// ============================================================
export async function getProperties(filter: PropertyFilter = {}): Promise<PropertyRecord[]> {
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const query: Record<string, unknown> = {};
      if (filter.category && filter.category !== "all") query.category = filter.category;
      if (filter.listingType && filter.listingType !== "all") query.listingType = filter.listingType;
      if (filter.area && filter.area !== "all") query.areaName = new RegExp(escapeRegex(filter.area), "i");
      if (filter.status && filter.status !== "all") query.status = filter.status;
      if (typeof filter.featured === "boolean") query.featured = filter.featured;
      if (typeof filter.exclusive === "boolean") query.exclusive = filter.exclusive;
      if (typeof filter.bedrooms === "number" && filter.bedrooms > 0) {
        query.bedrooms = filter.bedrooms >= 5 ? { $gte: 5 } : filter.bedrooms;
      }
      if (typeof filter.minPrice === "number" || typeof filter.maxPrice === "number") {
        const priceCond: Record<string, number> = {};
        if (typeof filter.minPrice === "number" && filter.minPrice > 0) priceCond.$gte = filter.minPrice;
        if (typeof filter.maxPrice === "number" && filter.maxPrice > 0) priceCond.$lte = filter.maxPrice;
        if (Object.keys(priceCond).length > 0) query.price = priceCond;
      }
      if (filter.q && filter.q.trim()) {
        const re = new RegExp(escapeRegex(filter.q.trim()), "i");
        query.$or = [{ title: re }, { location: re }, { areaName: re }, { description: re }];
      }

      const sortMap: Record<string, Record<string, 1 | -1>> = {
        newest: { createdAt: -1 },
        "price-asc": { price: 1 },
        "price-desc": { price: -1 },
        "area-desc": { carpetAreaSqFt: -1 },
      };
      const docs = await PropertyModel.find(query)
        .sort(sortMap[filter.sort || "newest"] || { createdAt: -1 })
        .lean();
      return docs.map((d) => stripMongoMeta(d) as PropertyRecord);
    } catch (err) {
      console.warn("[db] MongoDB unavailable for getProperties, using fallback:", err);
    }
  }

  const store = await readLocalStore();
  let list = [...store.properties];

  if (filter.category && filter.category !== "all") {
    list = list.filter((p) => p.category === filter.category);
  }
  if (filter.listingType && filter.listingType !== "all") {
    list = list.filter((p) => p.listingType === filter.listingType);
  }
  if (filter.area && filter.area !== "all") {
    const target = filter.area.toLowerCase();
    list = list.filter(
      (p) => p.areaName.toLowerCase().includes(target) || p.location.toLowerCase().includes(target)
    );
  }
  if (filter.status && filter.status !== "all") {
    list = list.filter((p) => p.status === filter.status);
  }
  if (typeof filter.featured === "boolean") {
    list = list.filter((p) => p.featured === filter.featured);
  }
  if (typeof filter.exclusive === "boolean") {
    list = list.filter((p) => p.exclusive === filter.exclusive);
  }
  if (typeof filter.bedrooms === "number" && filter.bedrooms > 0) {
    list = list.filter((p) => (filter.bedrooms! >= 5 ? p.bedrooms >= 5 : p.bedrooms === filter.bedrooms));
  }
  if (typeof filter.minPrice === "number" && filter.minPrice > 0) {
    list = list.filter((p) => p.price >= filter.minPrice!);
  }
  if (typeof filter.maxPrice === "number" && filter.maxPrice > 0) {
    list = list.filter((p) => p.price <= filter.maxPrice!);
  }
  if (filter.q && filter.q.trim()) {
    const q = filter.q.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.areaName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  switch (filter.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "area-desc":
      list.sort((a, b) => b.carpetAreaSqFt - a.carpetAreaSqFt);
      break;
    default:
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  return list;
}

export async function getPropertyBySlug(slug: string): Promise<PropertyRecord | null> {
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await PropertyModel.findOne({ slug }).lean();
    return doc ? (stripMongoMeta(doc) as PropertyRecord) : null;
  }
  const store = await readLocalStore();
  return store.properties.find((p) => p.slug === slug) || null;
}

export async function getPropertyById(id: string): Promise<PropertyRecord | null> {
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await PropertyModel.findOne({ id }).lean();
    return doc ? (stripMongoMeta(doc) as PropertyRecord) : null;
  }
  const store = await readLocalStore();
  return store.properties.find((p) => p.id === id) || null;
}

export async function createProperty(
  input: Omit<PropertyRecord, "id" | "slug" | "createdAt" | "updatedAt"> & { slug?: string }
): Promise<PropertyRecord> {
  const now = new Date().toISOString();
  if (isMongoConfigured()) {
    await connectMongo();
    const existing = await PropertyModel.find({}, { slug: 1 }).lean();
    const slug = makeUniqueSlug(
      input.slug || input.title,
      existing.map((e) => e.slug)
    );
    const created = await PropertyModel.create({
      ...input,
      id: `prop-${crypto.randomUUID().slice(0, 8)}`,
      slug,
    });
    return stripMongoMeta(created.toObject()) as PropertyRecord;
  }
  const store = await readLocalStore();
  const slug = makeUniqueSlug(
    input.slug || input.title,
    store.properties.map((p) => p.slug)
  );
  const record: PropertyRecord = {
    ...input,
    id: `prop-${crypto.randomUUID().slice(0, 8)}`,
    slug,
    createdAt: now,
    updatedAt: now,
  };
  store.properties.unshift(record);
  writeLocalStoreSync(store);
  return record;
}

export async function updateProperty(
  id: string,
  patch: Partial<PropertyRecord>
): Promise<PropertyRecord | null> {
  const updatedAt = new Date().toISOString();
  if (isMongoConfigured()) {
    await connectMongo();
    const safePatch = { ...patch, updatedAt };
    delete (safePatch as { id?: string }).id;
    const doc = await PropertyModel.findOneAndUpdate({ id }, { $set: safePatch }, { new: true }).lean();
    return doc ? (stripMongoMeta(doc) as PropertyRecord) : null;
  }
  const store = await readLocalStore();
  const idx = store.properties.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  store.properties[idx] = { ...store.properties[idx], ...patch, id, updatedAt };
  writeLocalStoreSync(store);
  return store.properties[idx];
}

export async function deleteProperty(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    await connectMongo();
    const res = await PropertyModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = await readLocalStore();
  const next = store.properties.filter((p) => p.id !== id);
  if (next.length === store.properties.length) return false;
  store.properties = next;
  writeLocalStoreSync(store);
  return true;
}

// ============================================================
// ENQUIRIES
// ============================================================
export async function getEnquiries(): Promise<EnquiryRecord[]> {
  if (isMongoConfigured()) {
    await connectMongo();
    const docs = await EnquiryModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => stripMongoMeta(d) as EnquiryRecord);
  }
  const store = await readLocalStore();
  return [...store.enquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createEnquiry(
  input: Omit<EnquiryRecord, "id" | "status" | "adminNotes" | "createdAt" | "updatedAt">
): Promise<EnquiryRecord> {
  const now = new Date().toISOString();
  const record: EnquiryRecord = {
    ...input,
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    status: "new",
    adminNotes: "",
    createdAt: now,
    updatedAt: now,
  };
  if (isMongoConfigured()) {
    await connectMongo();
    const created = await EnquiryModel.create(record);
    return stripMongoMeta(created.toObject()) as EnquiryRecord;
  }
  const store = await readLocalStore();
  store.enquiries.unshift(record);
  writeLocalStoreSync(store);
  return record;
}

export async function updateEnquiry(
  id: string,
  patch: Partial<Pick<EnquiryRecord, "status" | "adminNotes">>
): Promise<EnquiryRecord | null> {
  const updatedAt = new Date().toISOString();
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await EnquiryModel.findOneAndUpdate(
      { id },
      { $set: { ...patch, updatedAt } },
      { new: true }
    ).lean();
    return doc ? (stripMongoMeta(doc) as EnquiryRecord) : null;
  }
  const store = await readLocalStore();
  const idx = store.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  store.enquiries[idx] = { ...store.enquiries[idx], ...patch, updatedAt };
  writeLocalStoreSync(store);
  return store.enquiries[idx];
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    await connectMongo();
    const res = await EnquiryModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = await readLocalStore();
  const next = store.enquiries.filter((e) => e.id !== id);
  if (next.length === store.enquiries.length) return false;
  store.enquiries = next;
  writeLocalStoreSync(store);
  return true;
}

// ============================================================
// LEADS
// ============================================================
export async function getLeads(): Promise<LeadRecord[]> {
  if (isMongoConfigured()) {
    await connectMongo();
    const docs = await LeadModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => stripMongoMeta(d) as LeadRecord);
  }
  const store = await readLocalStore();
  return [...store.leads].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createLead(
  input: Omit<LeadRecord, "id" | "status" | "adminNotes" | "createdAt" | "updatedAt">
): Promise<LeadRecord> {
  const now = new Date().toISOString();
  const record: LeadRecord = {
    ...input,
    id: `lead-${crypto.randomUUID().slice(0, 8)}`,
    status: "new",
    adminNotes: "",
    createdAt: now,
    updatedAt: now,
  };
  if (isMongoConfigured()) {
    await connectMongo();
    const created = await LeadModel.create(record);
    return stripMongoMeta(created.toObject()) as LeadRecord;
  }
  const store = await readLocalStore();
  store.leads.unshift(record);
  writeLocalStoreSync(store);
  return record;
}

export async function updateLead(
  id: string,
  patch: Partial<Pick<LeadRecord, "status" | "adminNotes">>
): Promise<LeadRecord | null> {
  const updatedAt = new Date().toISOString();
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await LeadModel.findOneAndUpdate(
      { id },
      { $set: { ...patch, updatedAt } },
      { new: true }
    ).lean();
    return doc ? (stripMongoMeta(doc) as LeadRecord) : null;
  }
  const store = await readLocalStore();
  const idx = store.leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  store.leads[idx] = { ...store.leads[idx], ...patch, updatedAt };
  writeLocalStoreSync(store);
  return store.leads[idx];
}

export async function deleteLead(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    await connectMongo();
    const res = await LeadModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = await readLocalStore();
  const next = store.leads.filter((l) => l.id !== id);
  if (next.length === store.leads.length) return false;
  store.leads = next;
  writeLocalStoreSync(store);
  return true;
}

// ============================================================
// TESTIMONIALS
// ============================================================
export async function getTestimonials(onlyPublished = true): Promise<TestimonialRecord[]> {
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const filter = onlyPublished ? { published: true } : {};
      const docs = await TestimonialModel.find(filter).sort({ createdAt: -1 }).lean();
      return docs.map((d) => stripMongoMeta(d) as TestimonialRecord);
    } catch (err) {
      console.warn("[db] MongoDB unavailable for getTestimonials, using fallback:", err);
    }
  }
  const store = await readLocalStore();
  return store.testimonials
    .filter((t) => !onlyPublished || t.published)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createTestimonial(
  input: Omit<TestimonialRecord, "id" | "createdAt" | "updatedAt">
): Promise<TestimonialRecord> {
  const now = new Date().toISOString();
  const record: TestimonialRecord = {
    ...input,
    id: `test-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: now,
    updatedAt: now,
  };
  if (isMongoConfigured()) {
    await connectMongo();
    const created = await TestimonialModel.create(record);
    return stripMongoMeta(created.toObject()) as TestimonialRecord;
  }
  const store = await readLocalStore();
  store.testimonials.unshift(record);
  writeLocalStoreSync(store);
  return record;
}

export async function updateTestimonial(
  id: string,
  patch: Partial<TestimonialRecord>
): Promise<TestimonialRecord | null> {
  const updatedAt = new Date().toISOString();
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await TestimonialModel.findOneAndUpdate(
      { id },
      { $set: { ...patch, updatedAt } },
      { new: true }
    ).lean();
    return doc ? (stripMongoMeta(doc) as TestimonialRecord) : null;
  }
  const store = await readLocalStore();
  const idx = store.testimonials.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  store.testimonials[idx] = { ...store.testimonials[idx], ...patch, id, updatedAt };
  writeLocalStoreSync(store);
  return store.testimonials[idx];
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    await connectMongo();
    const res = await TestimonialModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = await readLocalStore();
  const next = store.testimonials.filter((t) => t.id !== id);
  if (next.length === store.testimonials.length) return false;
  store.testimonials = next;
  writeLocalStoreSync(store);
  return true;
}

// ============================================================
// ANALYTICS
// ============================================================
export async function getDashboardAnalytics(): Promise<DashboardAnalytics> {
  const [properties, categories, enquiries, leads, testimonials] = await Promise.all([
    getProperties(),
    getCategories(true),
    getEnquiries(),
    getLeads(),
    getTestimonials(false),
  ]);

  const catCounts = new Map<string, number>();
  for (const prop of properties) {
    catCounts.set(prop.category, (catCounts.get(prop.category) || 0) + 1);
  }

  return {
    totalProperties: properties.length,
    availableProperties: properties.filter((p) => p.status === "available").length,
    featuredProperties: properties.filter((p) => p.featured).length,
    exclusiveProperties: properties.filter((p) => p.exclusive).length,
    totalCategories: categories.length,
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter((e) => e.status === "new").length,
    scheduledVisits: enquiries.filter((e) => e.status === "scheduled" || e.type === "site-visit")
      .length,
    totalLeads: leads.length,
    newLeads: leads.filter((l) => l.status === "new").length,
    publishedTestimonials: testimonials.filter((t) => t.published).length,
    recentEnquiries: enquiries.slice(0, 6),
    recentProperties: properties.slice(0, 6),
    propertiesByCategory: categories.map((c) => ({
      category: c.name,
      count: catCounts.get(c.slug) || 0,
    })),
    storageMode: getStorageMode(),
  };
}
