import type { CategoryRecord, SiteSettings } from "@/types";

/**
 * GENUINE BUSINESS CONFIGURATION — AASHRAY PRIME PROPERTIES
 *
 * All details below were extracted verbatim from the official reference site:
 * https://muse.ai/s/aashray-prime-properties-sp7gxke1xgxjxca/TlZlvMAp4rLXJBSYw9BTo_e3rCpMhh1vHgdqSuI_aJs
 *
 * IMPORTANT: Fields intentionally left blank ("") — such as phone, whatsappNumber,
 * email, officeAddress, and reraNumber — are NOT publicly listed on the reference
 * website. Never invent placeholder business numbers or addresses here.
 * Configure them anytime via the Admin Dashboard (/admin -> Website & Contact).
 */

export const NASHIK_SERVICE_AREAS: string[] = [
  "Gangapur Road",
  "College Road",
  "Mahatma Nagar",
  "Indira Nagar",
  "Govind Nagar",
  "Canada Corner",
  "Pathardi Phata",
  "Nashik Road",
  "Ashoka Marg",
  "Tidke Colony",
  "Makhmalabad",
  "Adgaon",
  "Ambad",
  "Panchavati",
  "Dwarka",
  "Other area in Nashik",
];

export const BUY_BUDGET_OPTIONS = [
  { label: "Under ₹30 Lakh", min: 0, max: 3000000 },
  { label: "₹30 – ₹45 Lakh", min: 3000000, max: 4500000 },
  { label: "₹45 – ₹60 Lakh", min: 4500000, max: 6000000 },
  { label: "₹60 – ₹80 Lakh", min: 6000000, max: 8000000 },
  { label: "₹80 Lakh – ₹1 Crore", min: 8000000, max: 10000000 },
  { label: "Above ₹1 Crore", min: 10000000, max: 1000000000 },
];

export const RENT_BUDGET_OPTIONS = [
  { label: "Under ₹10,000 / mo", min: 0, max: 10000 },
  { label: "₹10,000 – ₹15,000 / mo", min: 10000, max: 15000 },
  { label: "₹15,000 – ₹20,000 / mo", min: 15000, max: 20000 },
  { label: "₹20,000 – ₹30,000 / mo", min: 20000, max: 30000 },
  { label: "Above ₹30,000 / mo", min: 30000, max: 1000000 },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: "Aashray Prime Properties",
  tagline: "Building Trust, Creating Homes",
  shortDescription:
    "Aashray Prime Properties is a real estate consultancy in Nashik — 1 to 5 BHK flats, commercial properties and plots with honest guidance. Founder & Director Aniket Jadhav personally shows options to every customer and arranges site visits.",
  heroKicker: "AASHRAY PRIME PROPERTIES · NASHIK",
  heroHeading: "Find a Place Beyond Ordinary.",
  heroSubtitle:
    "Exceptional spaces. Thoughtful investments. A better way to discover real estate.",
  heroImage: "/images/hero.jpg",
  logoUrl: "/images/aashray-logo.jpg",
  founderName: "Aniket Jadhav",
  founderTitle: "Founder & Director, Aashray Prime Properties · Nashik",
  founderImage: "",
  founderBio:
    "I started Aashray Prime Properties myself — on one belief: while buying a home, a customer should get honest information and personal guidance. Here you don't talk to some unknown team, you talk directly to me. Understanding your budget, preferred area and needs, I personally show you the right options and arrange site visits. “Building Trust, Creating Homes” is not just our tagline. It is how we work, every single day.",
  founderHighlights: [
    "Personally calls after your enquiry to understand your needs",
    "Real options as per your budget and area, no false prices",
    "Personally arranges site visits — no pressure at all",
  ],
  aboutIntro:
    "Aashray Prime Properties is an asset-light, digital real estate consultancy in Nashik, Maharashtra. No big office or stock — so all our time and attention goes only to your home. Personal guidance from the first site visit to the final paperwork.",
  vision:
    "To make every property journey in Nashik transparent, personal, and worthy of complete trust — helping families and investors acquire residences, commercial spaces, and land with total clarity.",
  mission:
    "To deliver honest, RERA-aware guidance tailored to every client's budget, preferred locality, and long-term aspirations — personally walking alongside you from the first enquiry and site visit to final registration and keys.",
  values: [
    {
      title: "Transparent Guidance",
      description:
        "We first understand your budget, family needs and preferred area — then show only homes that truly fit.",
    },
    {
      title: "Site Visits with Guidance",
      description:
        "Visit homes with us and understand carpet area, loading, floor, facing and surroundings before you decide.",
    },
    {
      title: "RERA-Aware Advice",
      description:
        "We move ahead only after checking the project's MahaRERA registration, approved plan and possession date — explained in simple language.",
    },
    {
      title: "Clear Pricing, No Hidden Charges",
      description:
        "Agreement value, stamp duty, registration and other charges explained in simple language before you decide.",
    },
    {
      title: "Home Loan Assistance",
      description:
        "From checking your eligibility to documents and bank process — we help you at every step of your home loan.",
    },
    {
      title: "End-to-End Support",
      description:
        "Site visit, negotiation, booking, loan and registration — one trusted person with you until you get your keys.",
    },
  ],
  city: "Nashik",
  state: "Maharashtra",
  country: "India",
  // Intentionally blank until configured by the business owner in Admin Dashboard
  officeAddress: "",
  phone: "",
  whatsappNumber: "",
  email: "",
  reraNumber: "",
  instagramHandle: "@aashrayprime_properties",
  instagramUrl: "https://www.instagram.com/aashrayprime_properties",
  facebookUrl: "",
  linkedinUrl: "",
  youtubeUrl: "",
  googleMapsEmbedUrl: "",
  seoTitle: "Aashray Prime Properties | Luxury Real Estate Consultancy in Nashik",
  seoDescription:
    "Discover curated 1 to 5 BHK residences, penthouses, commercial spaces, plots, and rental options across Nashik with personal, transparent guidance from Founder & Director Aniket Jadhav.",
  serviceAreas: NASHIK_SERVICE_AREAS,
  updatedAt: new Date().toISOString(),
};

export const ADVISORY_ROLES = [
  {
    number: "01",
    title: "Real Estate Consultant",
    description:
      "Honest advice on areas, budget, carpet area, loading and pricing — so you choose the right home, not just any home.",
  },
  {
    number: "02",
    title: "Broker",
    description:
      "We connect buyers and sellers directly, arrange site visits and complete the deal with fair negotiation for both sides.",
  },
  {
    number: "03",
    title: "Channel Partner",
    description:
      "Working with Nashik's builders and developers, we bring you new projects and the best available options first.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Send an Enquiry",
    description:
      "Fill the enquiry form — what you want, your budget and your preferred area in Nashik.",
  },
  {
    step: "02",
    title: "Get a Shortlist",
    description:
      "We share matching homes, commercial spaces or plots with clear details — no random listings.",
  },
  {
    step: "03",
    title: "Visit Together",
    description:
      "See the property with us and understand carpet area, loading, floor, facing and the surroundings.",
  },
  {
    step: "04",
    title: "Book & Register",
    description:
      "Negotiation, home loan, paperwork and registration — we stay with you until you get the keys.",
  },
];

export const FAQS = [
  {
    question: "What is stamp duty, and who pays it?",
    answer:
      "Stamp duty is a government tax paid when a property agreement is registered. It is usually paid by the buyer, over and above the property price, along with registration charges. Before you book, we explain the full cost — agreement value, stamp duty, registration and other charges — in simple language, so there are no surprises.",
  },
  {
    question: "Will you help with my home loan?",
    answer:
      "Yes. We help you understand your eligibility, the documents needed and the bank process, and guide you until the loan is sanctioned and disbursed. You can also plan your monthly instalment first with our EMI calculator.",
  },
  {
    question: "How do site visits work?",
    answer:
      "Send us your requirement through the enquiry form. We shortlist matching options, fix a time that suits you, and visit the property together — explaining carpet area, loading, floor, facing and the surroundings, so you can decide with full clarity.",
  },
  {
    question: "I am a broker or channel partner. How can I join?",
    answer:
      "Use the Apply / Join Us form on the Services page with your name, role and experience. Channel partners, brokers and consultants are all welcome — and if you are new to real estate but serious and hardworking, apply anyway and we will guide you.",
  },
  {
    question: "What types of properties do you deal in?",
    answer:
      "1 BHK to 5 BHK homes, penthouses, commercial spaces like shops and offices, plots / plotting around Nashik, and rental flats. Tell us your budget and preferred area, and we will share matching options with full details.",
  },
];

export const DEFAULT_CATEGORIES: CategoryRecord[] = [
  {
    id: "cat-1bhk",
    slug: "1-bhk-homes",
    name: "1 BHK Homes",
    tagline: "Smart start",
    badge: "1 BHK · Nashik",
    description:
      "A perfect first home for singles, couples and investors — compact, comfortable and easy on the budget, in well-connected Nashik locations.",
    highlights: [
      "Ideal first home or rental investment",
      "Low maintenance, easy home-loan EMI",
      "Near schools, markets & daily needs",
    ],
    image: "/images/cat-1bhk.jpg",
    order: 1,
    active: true,
  },
  {
    id: "cat-2bhk",
    slug: "2-bhk-homes",
    name: "2 BHK Homes",
    tagline: "Most loved by families",
    badge: "2 BHK · Nashik",
    description:
      "The most loved family home in Nashik — a bedroom for you, a room for children or parents, and living space everyone can enjoy together.",
    highlights: [
      "Perfect for small and growing families",
      "Balcony, parking & society amenities options",
      "Strong resale and rental demand",
    ],
    image: "/images/cat-2bhk.jpg",
    order: 2,
    active: true,
  },
  {
    id: "cat-3bhk",
    slug: "3-bhk-homes",
    name: "3 BHK Homes",
    tagline: "Space to grow",
    badge: "3 BHK · Nashik",
    description:
      "More space, more comfort — a master bedroom, children's room and a guest or pooja room, in premium Nashik neighbourhoods.",
    highlights: [
      "Generous carpet area & ventilation",
      "Premium locations and amenities",
      "Ideal long-term family home",
    ],
    image: "/images/cat-3bhk.jpg",
    order: 3,
    active: true,
  },
  {
    id: "cat-4bhk",
    slug: "4-bhk-residences",
    name: "4 BHK Residences",
    tagline: "Premium living",
    badge: "4 BHK · Nashik",
    description:
      "Residences for families who want it all — spacious rooms, a family lounge or home office, and a premium address in Nashik.",
    highlights: [
      "Large layouts with family lounge options",
      "Premium projects & gated communities",
      "Space for home office / study",
    ],
    image: "/images/cat-4bhk.jpg",
    order: 4,
    active: true,
  },
  {
    id: "cat-5bhk",
    slug: "5-bhk-penthouses",
    name: "5 BHK & Penthouses",
    tagline: "Luxury collection",
    badge: "5 BHK · Nashik",
    description:
      "The finest addresses in Nashik — expansive 5 BHK residences and penthouses with terraces, views and complete privacy.",
    highlights: [
      "Terrace & skyline-view options",
      "Maximum privacy and exclusivity",
      "Handpicked luxury projects",
    ],
    image: "/images/cat-5bhk.jpg",
    order: 5,
    active: true,
  },
  {
    id: "cat-commercial",
    slug: "commercial-spaces",
    name: "Commercial Spaces",
    tagline: "Shops · Offices · Showrooms",
    badge: "Commercial · Nashik",
    description:
      "Shops, offices and showroom spaces in Nashik's busy commercial areas — for your business, or as a rental-income investment.",
    highlights: [
      "High-footfall market & main-road options",
      "Office spaces for teams of every size",
      "Rental-income investment guidance",
    ],
    image: "/images/cat-commercial.jpg",
    order: 6,
    active: true,
  },
  {
    id: "cat-plots",
    slug: "plots-and-land",
    name: "Plots & Plotting",
    tagline: "Build your own home",
    badge: "Plots · Nashik",
    description:
      "Residential plots and plotting projects around Nashik — buy land today, build your dream home your way, and watch your investment grow.",
    highlights: [
      "Clear-title plot options with guidance",
      "NA / layout details explained simply",
      "Growing locations around Nashik",
    ],
    image: "/images/cat-plots.jpg",
    order: 7,
    active: true,
  },
];
