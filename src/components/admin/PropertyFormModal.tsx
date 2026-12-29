"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Plus, Trash2, Upload, X } from "lucide-react";
import { NASHIK_SERVICE_AREAS } from "@/config/siteConfig";
import type { CategoryRecord, FloorPlan, PropertyRecord } from "@/types";

interface Props {
  categories: CategoryRecord[];
  editing?: PropertyRecord | null;
  onClose: () => void;
  onSaved: (property: PropertyRecord, isNew: boolean) => void;
}

export function PropertyFormModal({ categories, editing, onClose, onSaved }: Props) {
  const [title, setTitle] = useState(editing?.title || "");
  const [category, setCategory] = useState(editing?.category || categories[0]?.slug || "2-bhk-homes");
  const [listingType, setListingType] = useState<"buy" | "rent">(editing?.listingType || "buy");
  const [status, setStatus] = useState<PropertyRecord["status"]>(editing?.status || "available");
  const [location, setLocation] = useState(editing?.location || "");
  const [areaName, setAreaName] = useState(editing?.areaName || NASHIK_SERVICE_AREAS[0]);
  const [address, setAddress] = useState(editing?.address || "");
  const [price, setPrice] = useState(String(editing?.price ?? 0));
  const [priceDisplay, setPriceDisplay] = useState(editing?.priceDisplay || "");
  const [priceNegotiable, setPriceNegotiable] = useState(editing?.priceNegotiable || false);
  const [bedrooms, setBedrooms] = useState(String(editing?.bedrooms ?? 2));
  const [bathrooms, setBathrooms] = useState(String(editing?.bathrooms ?? 2));
  const [carpetAreaSqFt, setCarpetAreaSqFt] = useState(String(editing?.carpetAreaSqFt ?? 0));
  const [builtUpAreaSqFt, setBuiltUpAreaSqFt] = useState(
    editing?.builtUpAreaSqFt ? String(editing.builtUpAreaSqFt) : ""
  );
  const [facing, setFacing] = useState(editing?.facing || "");
  const [floor, setFloor] = useState(editing?.floor || "");
  const [totalFloors, setTotalFloors] = useState(
    editing?.totalFloors ? String(editing.totalFloors) : ""
  );
  const [parking, setParking] = useState(editing?.parking || "");
  const [furnishing, setFurnishing] = useState<string>(editing?.furnishing || "");
  const [possession, setPossession] = useState(editing?.possession || "");
  const [reraId, setReraId] = useState(editing?.reraId || "");
  const [featured, setFeatured] = useState(editing?.featured || false);
  const [exclusive, setExclusive] = useState(editing?.exclusive || false);
  const [description, setDescription] = useState(editing?.description || "");
  const [amenitiesText, setAmenitiesText] = useState(editing?.amenities.join(", ") || "");
  const [images, setImages] = useState<string[]>(editing?.images || []);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [floorPlans, setFloorPlans] = useState<FloorPlan[]>(editing?.floorPlans || []);
  const [latitude, setLatitude] = useState(editing?.latitude ? String(editing.latitude) : "");
  const [longitude, setLongitude] = useState(editing?.longitude ? String(editing.longitude) : "");

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append("files", f));
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
        return;
      }
      setImages((prev) => [...prev, ...(data.urls || [])]);
    } catch {
      setError("Failed to upload images");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const addFloorPlan = () => {
    setFloorPlans((prev) => [...prev, { label: "Typical Floor Plan", areaSqFt: undefined, imageUrl: "" }]);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        category,
        listingType,
        status,
        location: location.trim() || `${areaName}, Nashik`,
        areaName,
        address: address.trim(),
        price: Number(price) || 0,
        priceDisplay: priceDisplay.trim(),
        priceNegotiable,
        bedrooms: Number(bedrooms) || 0,
        bathrooms: Number(bathrooms) || 0,
        carpetAreaSqFt: Number(carpetAreaSqFt) || 0,
        builtUpAreaSqFt: builtUpAreaSqFt ? Number(builtUpAreaSqFt) : undefined,
        facing: facing.trim(),
        floor: floor.trim(),
        totalFloors: totalFloors ? Number(totalFloors) : undefined,
        parking: parking.trim(),
        furnishing: furnishing || undefined,
        possession: possession.trim(),
        reraId: reraId.trim(),
        featured,
        exclusive,
        description: description.trim(),
        amenities: amenitiesText
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean),
        images,
        floorPlans: floorPlans.filter((fp) => fp.label.trim() && fp.imageUrl.trim()),
        latitude: latitude ? Number(latitude) : undefined,
        longitude: longitude ? Number(longitude) : undefined,
      };

      const url = editing ? `/api/properties/${editing.id}` : "/api/properties";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save property");
        return;
      }
      onSaved(data.property, !editing);
    } catch {
      setError("Network error while saving property");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-midnight/80 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl max-h-[92vh] overflow-y-auto border border-gold/40 shadow-2xl">
        <div className="sticky top-0 z-10 bg-midnight text-white px-6 py-4 flex items-center justify-between border-b border-gold/30">
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold">
              {editing ? "Edit Listing" : "New Listing"}
            </div>
            <h2 className="font-serif text-2xl">
              {editing ? editing.title : "Add Verified Property"}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="text-white/70 hover:text-gold p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Core Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Property Title *
              </label>
              <input
                type="text"
                required
                minLength={3}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Spacious 3 BHK Residence on Gangapur Road"
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                  Listing Type
                </label>
                <select
                  value={listingType}
                  onChange={(e) => setListingType(e.target.value as "buy" | "rent")}
                  className="w-full border border-border-light px-3 py-2.5 text-sm focus:outline-none focus:border-gold"
                >
                  <option value="buy">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PropertyRecord["status"])}
                  className="w-full border border-border-light px-3 py-2.5 text-sm focus:outline-none focus:border-gold"
                >
                  <option value="available">Available</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="sold">Sold</option>
                  <option value="rented">Rented</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Nashik Locality *
              </label>
              <select
                value={areaName}
                onChange={(e) => setAreaName(e.target.value)}
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              >
                {NASHIK_SERVICE_AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Display Location *
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Gangapur Road, Nashik"
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Price in INR *
              </label>
              <input
                type="number"
                required
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 6500000"
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Price Label Override (Optional)
              </label>
              <input
                type="text"
                value={priceDisplay}
                onChange={(e) => setPriceDisplay(e.target.value)}
                placeholder="e.g. ₹65 Lakh Onwards"
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border-light">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Bedrooms (BHK)
              </label>
              <input
                type="number"
                min={0}
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Bathrooms
              </label>
              <input
                type="number"
                min={0}
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Carpet Area (sq.ft)
              </label>
              <input
                type="number"
                min={0}
                value={carpetAreaSqFt}
                onChange={(e) => setCarpetAreaSqFt(e.target.value)}
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Built-up (sq.ft)
              </label>
              <input
                type="number"
                min={0}
                value={builtUpAreaSqFt}
                onChange={(e) => setBuiltUpAreaSqFt(e.target.value)}
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Facing
              </label>
              <input
                type="text"
                value={facing}
                onChange={(e) => setFacing(e.target.value)}
                placeholder="East / North-East"
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Floor / Total
              </label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  placeholder="4th"
                  className="w-1/2 border border-border-light px-2.5 py-2 text-sm"
                />
                <input
                  type="number"
                  value={totalFloors}
                  onChange={(e) => setTotalFloors(e.target.value)}
                  placeholder="12"
                  className="w-1/2 border border-border-light px-2.5 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Parking
              </label>
              <input
                type="text"
                value={parking}
                onChange={(e) => setParking(e.target.value)}
                placeholder="2 Covered"
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Furnishing
              </label>
              <select
                value={furnishing}
                onChange={(e) => setFurnishing(e.target.value)}
                className="w-full border border-border-light px-2.5 py-2 text-sm"
              >
                <option value="">Not specified</option>
                <option value="Unfurnished">Unfurnished</option>
                <option value="Semi-furnished">Semi-furnished</option>
                <option value="Fully furnished">Fully furnished</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Possession
              </label>
              <input
                type="text"
                value={possession}
                onChange={(e) => setPossession(e.target.value)}
                placeholder="Ready to Move / Dec 2027"
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                MahaRERA Registration ID
              </label>
              <input
                type="text"
                value={reraId}
                onChange={(e) => setReraId(e.target.value)}
                placeholder="P51600XXXXXX"
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Description & Amenities */}
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Description *
              </label>
              <textarea
                rows={4}
                required
                minLength={10}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the residence, architecture, natural light, neighborhood connectivity, and highlights..."
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1">
                Amenities (comma-separated)
              </label>
              <input
                type="text"
                value={amenitiesText}
                onChange={(e) => setAmenitiesText(e.target.value)}
                placeholder="Clubhouse, Lift, 24x7 Security, Power Backup, Gym, Landscaped Garden"
                className="w-full border border-border-light px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {/* Flags */}
          <div className="flex flex-wrap gap-6 text-xs text-midnight">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-gold w-4 h-4"
              />
              <span>Featured on Home Page</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={exclusive}
                onChange={(e) => setExclusive(e.target.checked)}
                className="accent-gold w-4 h-4"
              />
              <span>Exclusive Collection</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={priceNegotiable}
                onChange={(e) => setPriceNegotiable(e.target.checked)}
                className="accent-gold w-4 h-4"
              />
              <span>Price Negotiable</span>
            </label>
          </div>

          {/* Multi-Image Upload */}
          <div className="space-y-3 pt-2 border-t border-border-light">
            <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal font-medium">
              Property Photos ({images.length})
            </label>
            <div className="flex flex-wrap gap-3 items-center">
              <label className="inline-flex items-center gap-2 bg-ivory border border-gold/50 px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer hover:bg-gold hover:text-midnight transition-colors">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? "Uploading..." : "Upload Images"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <div className="flex flex-1 min-w-[240px] gap-2">
                <input
                  type="text"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="Or paste image URL (/images/... or https://...)"
                  className="flex-1 border border-border-light px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newImageUrl.trim()) {
                      setImages((prev) => [...prev, newImageUrl.trim()]);
                      setNewImageUrl("");
                    }
                  }}
                  className="border border-midnight px-3 py-2 text-xs hover:bg-midnight hover:text-white"
                >
                  Add
                </button>
              </div>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-2">
                {images.map((img, i) => (
                  <div key={`${img}-${i}`} className="relative group aspect-[4/3] bg-midnight overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 bg-midnight/85 text-white p-1 hover:text-red-400"
                      title="Remove image"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Floor Plans & Coordinates */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-border-light">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Full Street Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Optional exact address"
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Latitude (Optional)
              </label>
              <input
                type="number"
                step="any"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                placeholder="19.9975"
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                Longitude (Optional)
              </label>
              <input
                type="number"
                step="any"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                placeholder="73.7898"
                className="w-full border border-border-light px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.16em] text-charcoal">
                Floor Plans (Optional)
              </span>
              <button
                type="button"
                onClick={addFloorPlan}
                className="inline-flex items-center gap-1 text-xs text-gold-dark hover:text-midnight"
              >
                <Plus className="w-3.5 h-3.5" /> Add Floor Plan
              </button>
            </div>
            {floorPlans.map((fp, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={fp.label}
                  onChange={(e) =>
                    setFloorPlans((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item))
                    )
                  }
                  placeholder="Label"
                  className="sm:col-span-4 border border-border-light px-2.5 py-2 text-xs"
                />
                <input
                  type="number"
                  value={fp.areaSqFt ?? ""}
                  onChange={(e) =>
                    setFloorPlans((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, areaSqFt: Number(e.target.value) || undefined } : item
                      )
                    )
                  }
                  placeholder="Sq.ft"
                  className="sm:col-span-2 border border-border-light px-2.5 py-2 text-xs"
                />
                <input
                  type="text"
                  value={fp.imageUrl}
                  onChange={(e) =>
                    setFloorPlans((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, imageUrl: e.target.value } : item))
                    )
                  }
                  placeholder="Floor plan image URL"
                  className="sm:col-span-5 border border-border-light px-2.5 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setFloorPlans((prev) => prev.filter((_, i) => i !== idx))}
                  className="sm:col-span-1 text-red-600 hover:text-red-800 flex justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-2.5">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-border-light">
            <button
              type="button"
              onClick={onClose}
              className="border border-border-light px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-charcoal hover:border-midnight"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-midnight text-gold border border-midnight px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold hover:text-midnight transition-colors disabled:opacity-60"
            >
              {saving ? "Saving..." : editing ? "Update Property" : "Publish Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
