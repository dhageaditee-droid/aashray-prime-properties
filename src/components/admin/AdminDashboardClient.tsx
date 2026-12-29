"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  Database,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Pencil,
  Plus,
  Save,
  Settings,
  Star,
  Trash2,
  Users,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";
import { PropertyFormModal } from "@/components/admin/PropertyFormModal";
import { formatDate, formatINR } from "@/lib/utils";
import type {
  CategoryRecord,
  DashboardAnalytics,
  EnquiryRecord,
  LeadRecord,
  PropertyRecord,
  SiteSettings,
  TestimonialRecord,
} from "@/types";

type TabId =
  | "overview"
  | "properties"
  | "categories"
  | "enquiries"
  | "leads"
  | "testimonials"
  | "settings";

interface Props {
  adminName: string;
  adminEmail: string;
  initialAnalytics: DashboardAnalytics;
  initialProperties: PropertyRecord[];
  initialCategories: CategoryRecord[];
  initialEnquiries: EnquiryRecord[];
  initialLeads: LeadRecord[];
  initialTestimonials: TestimonialRecord[];
  initialSettings: SiteSettings;
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "properties", label: "Properties", icon: Building2 },
  { id: "categories", label: "Categories", icon: FolderKanban },
  { id: "enquiries", label: "Enquiries & Visits", icon: MessageSquare },
  { id: "leads", label: "Leads & Partners", icon: Users },
  { id: "testimonials", label: "Testimonials", icon: Star },
  { id: "settings", label: "Website & Contact", icon: Settings },
];

export function AdminDashboardClient({
  adminName,
  adminEmail,
  initialAnalytics,
  initialProperties,
  initialCategories,
  initialEnquiries,
  initialLeads,
  initialTestimonials,
  initialSettings,
}: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [analytics, setAnalytics] = useState<DashboardAnalytics>(initialAnalytics);
  const [properties, setProperties] = useState<PropertyRecord[]>(initialProperties);
  const [categories, setCategories] = useState<CategoryRecord[]>(initialCategories);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>(initialTestimonials);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);

  // Modals / forms
  const [propertyModalOpen, setPropertyModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<PropertyRecord | null>(null);

  // Category quick form
  const [catName, setCatName] = useState("");
  const [catTagline, setCatTagline] = useState("");
  const [catDescription, setCatDescription] = useState("");
  const [catImage, setCatImage] = useState("");

  // Testimonial form
  const [testName, setTestName] = useState("");
  const [testLocation, setTestLocation] = useState("");
  const [testType, setTestType] = useState("");
  const [testRating, setTestRating] = useState(5);
  const [testQuote, setTestQuote] = useState("");

  // Property search
  const [propSearch, setPropSearch] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const refreshAnalytics = async () => {
    const res = await fetch("/api/admin/analytics");
    if (res.ok) {
      const data = await res.json();
      setAnalytics(data.analytics);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // Property CRUD
  const handleDeleteProperty = async (id: string) => {
    if (!window.confirm("Delete this property permanently?")) return;
    const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
      notify("Property deleted");
      void refreshAnalytics();
    }
  };

  // Category CRUD
  const handleAddCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: catName.trim(),
        tagline: catTagline.trim(),
        badge: `${catName.trim()} · Nashik`,
        description: catDescription.trim(),
        image: catImage.trim() || "/images/cat-3bhk.jpg",
        order: categories.length + 1,
        active: true,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setCategories((prev) => [...prev, data.category]);
      setCatName("");
      setCatTagline("");
      setCatDescription("");
      setCatImage("");
      notify("Category added");
      void refreshAnalytics();
    } else {
      notify(data.error || "Failed to add category");
    }
  };

  const handleToggleCategory = async (cat: CategoryRecord) => {
    const res = await fetch(`/api/categories/${cat.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !cat.active }),
    });
    if (res.ok) {
      const data = await res.json();
      setCategories((prev) => prev.map((c) => (c.id === cat.id ? data.category : c)));
      notify("Category updated");
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm("Remove this category?")) return;
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
      notify("Category removed");
      void refreshAnalytics();
    }
  };

  // Enquiries
  const handleUpdateEnquiryStatus = async (id: string, status: EnquiryRecord["status"]) => {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setEnquiries((prev) => prev.map((e) => (e.id === id ? data.enquiry : e)));
      notify("Enquiry status updated");
      void refreshAnalytics();
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!window.confirm("Delete this enquiry?")) return;
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      notify("Enquiry deleted");
      void refreshAnalytics();
    }
  };

  // Leads
  const handleUpdateLeadStatus = async (id: string, status: LeadRecord["status"]) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
      notify("Lead status updated");
      void refreshAnalytics();
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!window.confirm("Delete this lead?")) return;
    const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      notify("Lead deleted");
      void refreshAnalytics();
    }
  };

  // Testimonials
  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientName: testName.trim(),
        location: testLocation.trim(),
        propertyType: testType.trim(),
        rating: testRating,
        quote: testQuote.trim(),
        published: true,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setTestimonials((prev) => [data.testimonial, ...prev]);
      setTestName("");
      setTestLocation("");
      setTestType("");
      setTestQuote("");
      setTestRating(5);
      notify("Testimonial added");
      void refreshAnalytics();
    } else {
      notify(data.error || "Failed to add testimonial");
    }
  };

  const handleToggleTestimonial = async (t: TestimonialRecord) => {
    const res = await fetch(`/api/testimonials/${t.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !t.published }),
    });
    if (res.ok) {
      const data = await res.json();
      setTestimonials((prev) => prev.map((item) => (item.id === t.id ? data.testimonial : item)));
      notify("Testimonial updated");
      void refreshAnalytics();
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!window.confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      notify("Testimonial deleted");
      void refreshAnalytics();
    }
  };

  // Site Settings
  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings);
        notify("Website content & contact details saved");
      } else {
        notify(data.error || "Failed to save settings");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const filteredProps = properties.filter((p) => {
    const q = propSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const maxCatCount = Math.max(1, ...analytics.propertiesByCategory.map((c) => c.count));

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-midnight text-white border-r border-gold/25 flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-lg tracking-tight">
                AASHRAY<span className="text-bronze">.</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.26em] text-white/50">
                Admin Dashboard
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white/70"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "bg-gold text-midnight font-semibold"
                      : "text-white/75 hover:bg-white/5 hover:text-gold"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.id === "enquiries" && analytics.newEnquiries > 0 && (
                    <span className="ml-auto bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                      {analytics.newEnquiries}
                    </span>
                  )}
                  {item.id === "leads" && analytics.newLeads > 0 && (
                    <span className="ml-auto bg-gold/30 text-gold text-[10px] px-1.5 py-0.5 rounded-full">
                      {analytics.newLeads}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-[11px] text-white/55">
            <Database className="w-3.5 h-3.5 text-gold" />
            <span>
              Storage: {analytics.storageMode === "mongodb" ? "MongoDB" : "Local JSON Store"}
            </span>
          </div>
          <div className="text-xs">
            <div className="text-white font-medium truncate">{adminName}</div>
            <div className="text-white/45 text-[11px] truncate">{adminEmail}</div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <Link
              href="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 border border-white/20 py-2 text-[10px] uppercase tracking-[0.14em] hover:border-gold hover:text-gold"
            >
              <ExternalLink className="w-3 h-3" /> Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 inline-flex items-center justify-center gap-1.5 border border-white/20 py-2 text-[10px] uppercase tracking-[0.14em] hover:border-red-400 hover:text-red-300"
            >
              <LogOut className="w-3 h-3" /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-border-light px-5 sm:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-midnight"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-2xl text-midnight capitalize">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingProperty(null);
              setPropertyModalOpen(true);
            }}
            className="inline-flex items-center gap-2 bg-midnight text-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-gold hover:text-midnight transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Property</span>
          </button>
        </header>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-midnight text-gold border border-gold/50 px-5 py-3 text-xs uppercase tracking-[0.14em] shadow-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {toast}
          </div>
        )}

        <main className="p-5 sm:p-8 flex-1 space-y-8">
          {/* ================================================= */}
          {/* TAB: OVERVIEW                                      */}
          {/* ================================================= */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    label: "Total Properties",
                    value: analytics.totalProperties,
                    sub: "Published in catalog",
                  },
                  {
                    label: "Active Properties",
                    value: analytics.availableProperties,
                    sub: `${analytics.featuredProperties} featured`,
                  },
                  {
                    label: "Total Enquiries",
                    value: analytics.totalEnquiries,
                    sub: `${analytics.newEnquiries} new requests`,
                  },
                  {
                    label: "Recent Leads",
                    value: analytics.totalLeads,
                    sub: `${analytics.newLeads} pending review`,
                  },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-border-light p-6">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-muted mb-2">
                      {stat.label}
                    </div>
                    <div className="font-serif text-4xl text-midnight">{stat.value}</div>
                    <div className="text-xs text-gold-dark mt-1">{stat.sub}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-white border border-border-light p-6 space-y-4">
                  <h2 className="font-serif text-xl text-midnight">Listings by Category</h2>
                  <div className="space-y-3">
                    {analytics.propertiesByCategory.map((item) => (
                      <div key={item.category} className="space-y-1">
                        <div className="flex justify-between text-xs text-charcoal">
                          <span>{item.category}</span>
                          <span className="font-semibold">{item.count}</span>
                        </div>
                        <div className="h-2 bg-ivory overflow-hidden">
                          <div
                            className="h-full bg-gold transition-all"
                            style={{ width: `${(item.count / maxCatCount) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 bg-white border border-border-light p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl text-midnight">Recent Enquiries</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("enquiries")}
                      className="text-xs uppercase tracking-[0.16em] text-gold-dark hover:text-midnight"
                    >
                      View All
                    </button>
                  </div>
                  {analytics.recentEnquiries.length === 0 ? (
                    <p className="text-sm text-muted py-6">
                      No customer enquiries received yet. Enquiries from the public website will
                      appear here automatically.
                    </p>
                  ) : (
                    <div className="divide-y divide-border-light">
                      {analytics.recentEnquiries.map((e) => (
                        <div key={e.id} className="py-3 flex items-center justify-between gap-4">
                          <div>
                            <div className="text-sm font-medium text-midnight">{e.name}</div>
                            <div className="text-xs text-muted">
                              {e.phone} · {e.requirement || e.propertyTitle || e.type}
                            </div>
                          </div>
                          <span className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 bg-ivory border border-gold/30 text-charcoal">
                            {e.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================= */}
          {/* TAB: PROPERTIES CRUD                               */}
          {/* ================================================= */}
          {activeTab === "properties" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row justify-between gap-3">
                <input
                  type="text"
                  value={propSearch}
                  onChange={(e) => setPropSearch(e.target.value)}
                  placeholder="Search properties by title, location, category..."
                  className="bg-white border border-border-light px-4 py-2.5 text-sm w-full sm:max-w-md focus:outline-none focus:border-gold"
                />
                <span className="text-xs text-muted self-center">
                  {filteredProps.length} listings
                </span>
              </div>

              {filteredProps.length === 0 ? (
                <div className="bg-white border border-border-light p-12 text-center space-y-3">
                  <Building2 className="w-8 h-8 text-gold mx-auto" />
                  <h3 className="font-serif text-2xl text-midnight">No Listings Published Yet</h3>
                  <p className="text-sm text-muted max-w-md mx-auto">
                    Click “Add Property” to publish your first verified listing with multiple
                    photos, floor plans, specifications, and location coordinates.
                  </p>
                </div>
              ) : (
                <div className="bg-white border border-border-light overflow-x-auto">
                  <table className="w-full min-w-[760px] text-sm">
                    <thead className="bg-ivory text-[10px] uppercase tracking-[0.18em] text-muted border-b border-border-light">
                      <tr>
                        <th className="p-4 text-left">Property</th>
                        <th className="p-4 text-left">Category</th>
                        <th className="p-4 text-left">Price</th>
                        <th className="p-4 text-left">Type / Status</th>
                        <th className="p-4 text-left">Flags</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-light">
                      {filteredProps.map((prop) => (
                        <tr key={prop.id} className="hover:bg-ivory/40">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={prop.images[0] || "/images/cat-3bhk.jpg"}
                                alt=""
                                className="w-14 h-10 object-cover bg-midnight shrink-0"
                              />
                              <div>
                                <div className="font-medium text-midnight">{prop.title}</div>
                                <div className="text-xs text-muted">{prop.location}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-xs capitalize">
                            {prop.category.replace(/-/g, " ")}
                          </td>
                          <td className="p-4 font-medium">
                            {prop.priceDisplay || formatINR(prop.price, true)}
                          </td>
                          <td className="p-4 text-xs capitalize">
                            {prop.listingType} · {prop.status}
                          </td>
                          <td className="p-4">
                            <div className="flex gap-1.5">
                              {prop.featured && (
                                <span className="text-[10px] bg-gold/20 text-gold-dark px-2 py-0.5 uppercase">
                                  Featured
                                </span>
                              )}
                              {prop.exclusive && (
                                <span className="text-[10px] bg-midnight text-gold px-2 py-0.5 uppercase">
                                  Exclusive
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <Link
                              href={`/properties/${prop.slug}`}
                              target="_blank"
                              className="inline-flex p-1.5 text-muted hover:text-midnight"
                              title="View live"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProperty(prop);
                                setPropertyModalOpen(true);
                              }}
                              className="inline-flex p-1.5 text-muted hover:text-gold-dark"
                              title="Edit"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProperty(prop.id)}
                              className="inline-flex p-1.5 text-muted hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================================================= */}
          {/* TAB: CATEGORIES                                    */}
          {/* ================================================= */}
          {activeTab === "categories" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddCategory}
                className="lg:col-span-4 bg-white border border-border-light p-6 space-y-4 h-fit"
              >
                <h2 className="font-serif text-xl text-midnight">Add Category</h2>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="Category Name (e.g. Luxury Villas)"
                  className="w-full border border-border-light px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={catTagline}
                  onChange={(e) => setCatTagline(e.target.value)}
                  placeholder="Short Tagline"
                  className="w-full border border-border-light px-3 py-2.5 text-sm"
                />
                <textarea
                  rows={3}
                  value={catDescription}
                  onChange={(e) => setCatDescription(e.target.value)}
                  placeholder="Brief description"
                  className="w-full border border-border-light px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={catImage}
                  onChange={(e) => setCatImage(e.target.value)}
                  placeholder="Image URL (optional)"
                  className="w-full border border-border-light px-3 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-midnight text-gold py-2.5 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-gold hover:text-midnight transition-colors"
                >
                  Add Category
                </button>
              </form>

              <div className="lg:col-span-8 space-y-3">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white border border-border-light p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={cat.image || "/images/cat-3bhk.jpg"}
                        alt=""
                        className="w-16 h-12 object-cover shrink-0 bg-midnight"
                      />
                      <div className="min-w-0">
                        <div className="font-serif text-lg text-midnight truncate">{cat.name}</div>
                        <div className="text-xs text-muted truncate">
                          {cat.slug} · {cat.tagline}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleCategory(cat)}
                        className={`px-3 py-1 text-[10px] uppercase tracking-[0.14em] border ${
                          cat.active
                            ? "bg-ivory border-gold text-midnight"
                            : "border-border-light text-muted"
                        }`}
                      >
                        {cat.active ? "Active" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="p-2 text-muted hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================= */}
          {/* TAB: ENQUIRIES                                     */}
          {/* ================================================= */}
          {activeTab === "enquiries" && (
            <div className="space-y-4">
              {enquiries.length === 0 ? (
                <div className="bg-white border border-border-light p-12 text-center text-sm text-muted">
                  No customer enquiries received yet.
                </div>
              ) : (
                enquiries.map((e) => (
                  <div
                    key={e.id}
                    className="bg-white border border-border-light p-6 flex flex-col lg:flex-row justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-xl text-midnight">{e.name}</span>
                        <span className="text-[10px] uppercase tracking-[0.16em] bg-ivory border border-gold/30 px-2 py-0.5">
                          {e.type}
                        </span>
                        <span className="text-xs text-muted">{formatDate(e.createdAt)}</span>
                      </div>
                      <div className="text-sm text-charcoal">
                        <strong>Phone:</strong> {e.phone}{" "}
                        {e.email && (
                          <>
                            · <strong>Email:</strong> {e.email}
                          </>
                        )}
                      </div>
                      <div className="text-xs text-muted space-x-3">
                        {e.propertyTitle && <span>Property: {e.propertyTitle}</span>}
                        {e.requirement && <span>Req: {e.requirement}</span>}
                        {e.budget && <span>Budget: {e.budget}</span>}
                        {e.preferredArea && <span>Area: {e.preferredArea}</span>}
                        {e.preferredDate && (
                          <span>
                            Visit: {e.preferredDate} {e.preferredTime || ""}
                          </span>
                        )}
                      </div>
                      {e.message && (
                        <p className="text-xs text-charcoal bg-ivory/70 p-3 mt-2">{e.message}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start lg:self-center shrink-0">
                      <a
                        href={`tel:${e.phone.replace(/[^\d+]/g, "")}`}
                        className="border border-stone bg-ivory px-3 py-2 text-xs font-medium text-ink hover:border-ink transition-colors"
                      >
                        Call
                      </a>
                      <a
                        href={`https://wa.me/${e.phone.replace(/[^\d]/g, "").length === 10 ? "91" + e.phone.replace(/[^\d]/g, "") : e.phone.replace(/[^\d]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-bronze/60 bg-canvas px-3 py-2 text-xs font-medium text-bronze-dark hover:bg-bronze hover:text-canvas transition-colors"
                      >
                        WhatsApp
                      </a>
                      <select
                        value={e.status}
                        onChange={(ev) =>
                          handleUpdateEnquiryStatus(e.id, ev.target.value as EnquiryRecord["status"])
                        }
                        className="border border-border-light px-3 py-2 text-xs bg-white"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="scheduled">Visit Scheduled</option>
                        <option value="closed">Closed</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteEnquiry(e.id)}
                        className="p-2 text-muted hover:text-red-600"
                        title="Delete enquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ================================================= */}
          {/* TAB: LEADS & PARTNERS                              */}
          {/* ================================================= */}
          {activeTab === "leads" && (
            <div className="space-y-4">
              {leads.length === 0 ? (
                <div className="bg-white border border-border-light p-12 text-center text-sm text-muted">
                  No partner applications or leads received yet.
                </div>
              ) : (
                leads.map((l) => (
                  <div
                    key={l.id}
                    className="bg-white border border-border-light p-6 flex flex-col lg:flex-row justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-xl text-midnight">{l.name}</span>
                        <span className="text-[10px] uppercase tracking-[0.16em] bg-ivory border border-gold/30 px-2 py-0.5">
                          {l.role || l.source}
                        </span>
                        <span className="text-xs text-muted">{formatDate(l.createdAt)}</span>
                      </div>
                      <div className="text-sm text-charcoal">
                        {l.phone} {l.email ? `· ${l.email}` : ""}{" "}
                        {l.experience ? `· Experience: ${l.experience}` : ""}
                      </div>
                      {l.message && <p className="text-xs text-muted pt-1">{l.message}</p>}
                    </div>
                    <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
                      <select
                        value={l.status}
                        onChange={(ev) =>
                          handleUpdateLeadStatus(l.id, ev.target.value as LeadRecord["status"])
                        }
                        className="border border-border-light px-3 py-2 text-xs bg-white"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="approved">Approved</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteLead(l.id)}
                        className="p-2 text-muted hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ================================================= */}
          {/* TAB: TESTIMONIALS                                  */}
          {/* ================================================= */}
          {activeTab === "testimonials" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddTestimonial}
                className="lg:col-span-4 bg-white border border-border-light p-6 space-y-4 h-fit"
              >
                <h2 className="font-serif text-xl text-midnight">Add Genuine Client Review</h2>
                <input
                  type="text"
                  required
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="Client Name"
                  className="w-full border border-border-light px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={testLocation}
                  onChange={(e) => setTestLocation(e.target.value)}
                  placeholder="Locality (e.g. Gangapur Road)"
                  className="w-full border border-border-light px-3 py-2.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={testType}
                    onChange={(e) => setTestType(e.target.value)}
                    placeholder="e.g. 3 BHK Home"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                  <select
                    value={testRating}
                    onChange={(e) => setTestRating(Number(e.target.value))}
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  required
                  minLength={10}
                  value={testQuote}
                  onChange={(e) => setTestQuote(e.target.value)}
                  placeholder="Verified client testimonial (min 10 chars)..."
                  className="w-full border border-border-light px-3 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-midnight text-gold py-2.5 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-gold hover:text-midnight transition-colors"
                >
                  Publish Review
                </button>
              </form>

              <div className="lg:col-span-8 space-y-3">
                {testimonials.length === 0 ? (
                  <div className="bg-white border border-border-light p-12 text-center text-sm text-muted">
                    No client testimonials added yet. Only publish genuine verified client feedback.
                  </div>
                ) : (
                  testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="bg-white border border-border-light p-5 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="font-serif text-lg text-midnight">{t.clientName}</div>
                        <div className="text-xs text-muted">
                          {[t.propertyType, t.location, `${t.rating}/5`].filter(Boolean).join(" · ")}
                        </div>
                        <p className="text-sm text-charcoal italic">“{t.quote}”</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleTestimonial(t)}
                          className={`px-3 py-1 text-[10px] uppercase tracking-[0.14em] border ${
                            t.published
                              ? "bg-ivory border-gold text-midnight"
                              : "border-border-light text-muted"
                          }`}
                        >
                          {t.published ? "Published" : "Hidden"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="p-2 text-muted hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ================================================= */}
          {/* TAB: WEBSITE CONTENT & CONTACT SETTINGS            */}
          {/* ================================================= */}
          {activeTab === "settings" && (
            <form onSubmit={handleSaveSettings} className="bg-white border border-border-light p-6 sm:p-8 space-y-8">
              <div>
                <h2 className="font-serif text-2xl text-midnight mb-1">
                  Contact Details & Public Channels
                </h2>
                <p className="text-xs text-muted">
                  Leave any field blank if you prefer not to publish it publicly. Adding a WhatsApp
                  number automatically enables one-click WhatsApp enquiry buttons across the site.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    placeholder="Optional (e.g. +91 XXXXX XXXXX)"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    WhatsApp Number (digits + 91)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    placeholder="e.g. 9198XXXXXXXX"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    placeholder="Optional business email"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Full Office Address
                  </label>
                  <input
                    type="text"
                    value={settings.officeAddress}
                    onChange={(e) => setSettings({ ...settings, officeAddress: e.target.value })}
                    placeholder="Optional street address (defaults to Nashik, Maharashtra, India)"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    MahaRERA Registration ID
                  </label>
                  <input
                    type="text"
                    value={settings.reraNumber}
                    onChange={(e) => setSettings({ ...settings, reraNumber: e.target.value })}
                    placeholder="Optional"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-border-light space-y-4">
                <h3 className="font-serif text-xl text-midnight">Social & Maps</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={settings.instagramUrl}
                    onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                    placeholder="Instagram URL"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={settings.facebookUrl}
                    onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                    placeholder="Facebook URL (optional)"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={settings.linkedinUrl}
                    onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                    placeholder="LinkedIn URL (optional)"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={settings.googleMapsEmbedUrl}
                    onChange={(e) => setSettings({ ...settings, googleMapsEmbedUrl: e.target.value })}
                    placeholder="Google Maps Embed URL (optional)"
                    className="w-full border border-border-light px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-border-light space-y-4">
                <h3 className="font-serif text-xl text-midnight">Hero & Brand Content</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                      Hero Heading
                    </label>
                    <input
                      type="text"
                      value={settings.heroHeading}
                      onChange={(e) => setSettings({ ...settings, heroHeading: e.target.value })}
                      className="w-full border border-border-light px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={settings.tagline}
                      onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                      className="w-full border border-border-light px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                      Hero Subtitle
                    </label>
                    <input
                      type="text"
                      value={settings.heroSubtitle}
                      onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                      className="w-full border border-border-light px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                      About Us Introduction
                    </label>
                    <textarea
                      rows={3}
                      value={settings.aboutIntro}
                      onChange={(e) => setSettings({ ...settings, aboutIntro: e.target.value })}
                      className="w-full border border-border-light px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                      Founder Bio
                    </label>
                    <textarea
                      rows={3}
                      value={settings.founderBio}
                      onChange={(e) => setSettings({ ...settings, founderBio: e.target.value })}
                      className="w-full border border-border-light px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex items-center gap-2 bg-midnight text-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold hover:text-midnight transition-colors disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  {savingSettings ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          )}
        </main>
      </div>

      {propertyModalOpen && (
        <PropertyFormModal
          categories={categories}
          editing={editingProperty}
          onClose={() => {
            setPropertyModalOpen(false);
            setEditingProperty(null);
          }}
          onSaved={(saved, isNew) => {
            if (isNew) {
              setProperties((prev) => [saved, ...prev]);
              notify("Property published");
            } else {
              setProperties((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
              notify("Property updated");
            }
            setPropertyModalOpen(false);
            setEditingProperty(null);
            void refreshAnalytics();
          }}
        />
      )}
    </div>
  );
}
