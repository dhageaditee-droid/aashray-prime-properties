# Aashray Prime Properties

An editorial, architectural luxury real estate platform built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **REST APIs**, and **MongoDB (Mongoose)** with an automatic local JSON fallback store for zero-config previews.

**Visual Identity:** Deep Forest Green (`#172B24` / `#0E1D17`), Warm Ivory (`#F6F2EA` / `#FBF9F5`), Muted Champagne Gold (`#BFA374`), Soft Stone Grey (`#C8C1B4`), and Rich Charcoal (`#222523`) — paired with **Cormorant Garamond** (editorial display serif) and **Plus Jakarta Sans** (body & UI).

---

## Genuine Business Details Extracted

All public business facts were extracted verbatim from the official reference website:
`https://muse.ai/s/aashray-prime-properties-sp7gxke1xgxjxca/TlZlvMAp4rLXJBSYw9BTo_e3rCpMhh1vHgdqSuI_aJs`

- **Company Name:** Aashray Prime Properties
- **Tagline:** Building Trust, Creating Homes
- **Founder & Director:** Aniket Jadhav
- **Location:** Nashik, Maharashtra, India (asset-light, digital real estate consultancy)
- **Instagram:** [@aashrayprime_properties](https://www.instagram.com/aashrayprime_properties)
- **Service Areas:** Gangapur Road, College Road, Mahatma Nagar, Indira Nagar, Govind Nagar, Canada Corner, Pathardi Phata, Nashik Road, Ashoka Marg, Tidke Colony, Makhmalabad, Adgaon, Ambad, Panchavati, Dwarka
- **Portfolio Segments:** 1 BHK, 2 BHK, 3 BHK, 4 BHK Residences, 5 BHK & Penthouses, Commercial Spaces, Plots & Plotting, and Rentals

> **Strict Honesty Policy:** No fake phone numbers, fake email addresses, fake office street addresses, fake property listings, or fabricated client reviews are seeded anywhere. Missing business contact fields are left intentionally blank and can be configured anytime in **Admin Dashboard → Website & Contact** (or in `src/config/siteConfig.ts`).

---

## Features

### Public Website
- **Home Page (`/`)** — Luxury twilight hero, floating property search, company intro, featured/exclusive properties (or verified live-inventory concierge + 7 curated category collections), 3 advisory roles, 6 trust pillars, 4-step process, interactive EMI calculator, genuine testimonials section, FAQs, CTA, and editorial footer.
- **About Us (`/about`)** — Company intro, vision, mission, Founder & Director Aniket Jadhav profile, advisory roles, core values, and served Nashik localities.
- **Properties (`/properties`)** — Live search and filtering (keyword, Buy/Rent, category, locality, budget range, BHK, exclusive toggle, sorting), comparison toggles, and private shortlist concierge.
- **Property Details (`/properties/[slug]`)** — Fullscreen image gallery/lightbox, complete specifications, amenities, floor plans, Google Maps embed, EMI calculator, inline Enquiry & Schedule-a-Site-Visit form, smart WhatsApp/Instagram handoff, similar properties, and JSON-LD `RealEstateListing` SEO markup.
- **Our Services (`/services`)** — All 7 curated property categories, Rental Concierge, Advisory process, and Channel Partner / Broker **Apply / Join Us** form.
- **Contact Us (`/contact`)** — Genuine Nashik location & Instagram details, dynamically shown phone/WhatsApp/email/address once configured, validated enquiry form, Google Maps Nashik embed, and FAQs.
- **Property Comparison (`/compare`)** — Side-by-side comparison of up to 4 properties with persistent `localStorage` state and floating bottom compare bar.
- **SEO** — Dynamic page metadata, Open Graph tags, `RealEstateAgent` & `RealEstateListing` JSON-LD schemas, dynamic `/sitemap.xml`, and `/robots.txt`.

### Secure Admin Dashboard (`/admin`)
- Protected via **Edge Middleware** + server-side session checks (`bcryptjs` password hashing + HTTP-only `HS256` JWT cookie via `jose`).
- **Overview Analytics** — KPI metrics, storage mode indicator, category chart, and recent enquiries.
- **Properties CRUD** — Add, edit, delete listings with **multi-image file upload** (`/api/admin/upload`, JPG/PNG/WEBP up to 5 MB each), image URL input, floor plans, amenities, coordinates, featured/exclusive switches, and status tracking.
- **Categories Manager** — Add, toggle active/hidden, and remove property categories.
- **Enquiries & Site Visits** — View and update status (`New`, `Contacted`, `Scheduled`, `Closed`) and delete records.
- **Leads & Partners** — Manage Channel Partner / Broker / Consultant applications.
- **Testimonials Manager** — Publish/hide/delete genuine client reviews.
- **Website & Contact Settings** — Live CMS editor for phone, WhatsApp number (enables WhatsApp buttons automatically across the entire site), email, office address, MahaRERA ID, social links, Google Maps embed URL, hero text, about intro, and founder bio.

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Key variables:
| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used for SEO metadata & `sitemap.xml` |
| `MONGODB_URI` | MongoDB Atlas or local connection string. Leave blank to use the built-in persistent local JSON store (`data/store.json`). |
| `JWT_SECRET` | Strong random secret (min 32 characters) for signing Admin JWT cookies |
| `ADMIN_EMAIL` | Initial admin login email (seeded automatically on first startup) |
| `ADMIN_PASSWORD` | Initial admin login password (change immediately in production!) |
| `ADMIN_NAME` | Admin display name (`Aniket Jadhav`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFY_EMAIL` | Optional SMTP credentials for instant enquiry email notifications |

### 3. Run Development Server
```bash
npm run dev
```
Open:
- Public site: `http://localhost:3000`
- Admin panel: `http://localhost:3000/admin` (sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env.local`)

---

## Production Build & Deployment

```bash
npm run typecheck
npm run build
npm run start
```

### Deploying to Vercel / VPS
1. Provision a **MongoDB Atlas** database and copy the connection string into `MONGODB_URI`.
2. Set `NEXT_PUBLIC_SITE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optional `SMTP_*` variables in your host environment.
3. For persistent uploaded property images on serverless platforms (like Vercel), swap `src/app/api/admin/upload/route.ts` to upload to Cloudinary, S3, or Vercel Blob — or deploy on a Node host/Docker volume with persistent `public/uploads/`.

---

## Security Highlights
- `bcryptjs` password hashing (cost factor 12)
- Signed HTTP-only, `SameSite=Lax`, `Secure` (production) JWT cookies
- Edge Middleware route protection for `/admin/*` + server-side session checks on every mutating API endpoint
- Zod schema validation and HTML/control-character sanitization on all API inputs
- Escaped regex queries to prevent MongoDB ReDoS / injection
- Rate limiting on login, enquiry, and lead endpoints
- Strict security response headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)
- Uploaded image MIME-type & size enforcement with UUID filenames

---

## Project Structure
```
src/
├── app/
│   ├── api/                # REST APIs (auth, properties, categories, enquiries, leads, testimonials, settings, upload, analytics)
│   ├── admin/              # Protected Admin Dashboard & Login page
│   ├── properties/         # Listing page + dynamic /properties/[slug] detail page
│   ├── about/              # About Us & Founder page
│   ├── services/           # Services & Partner Application page
│   ├── contact/            # Contact Us, Maps & FAQs page
│   ├── compare/            # Side-by-side Property Comparison page
│   ├── sitemap.ts          # Dynamic XML sitemap
│   └── robots.ts           # Dynamic robots.txt
├── components/
│   ├── admin/              # AdminDashboardClient & PropertyFormModal
│   └── ...                 # Header, Footer, PropertyCard, EnquiryForm, EMICalculator, Gallery, CompareBar
├── config/
│   └── siteConfig.ts       # Verified genuine business configuration
├── lib/
│   ├── db.ts               # Dual-mode repository (MongoDB / local JSON fallback)
│   ├── models.ts           # Mongoose schemas
│   ├── auth.ts             # JWT + bcrypt + rate limiting
│   ├── validation.ts       # Zod schemas
│   ├── mailer.ts           # Optional SMTP email notifier
│   └── utils.ts            # INR formatting, EMI calculation, WhatsApp helpers, sanitization
└── types/
    └── index.ts            # Shared TypeScript interfaces
```
