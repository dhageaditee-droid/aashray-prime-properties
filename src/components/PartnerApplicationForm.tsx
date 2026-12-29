"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function PartnerApplicationForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Channel Partner");
  const [experience, setExperience] = useState("Fresher / New");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.replace(/[^\d]/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile / WhatsApp number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "partner-application",
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          role,
          experience,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit application.");
        return;
      }
      setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="bg-ivory border border-gold/40 p-7 flex items-start gap-3">
        <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-0.5" />
        <div>
          <h4 className="font-serif text-xl text-midnight">Application Received</h4>
          <p className="text-sm text-charcoal mt-1 leading-relaxed">
            Thank you for your interest in growing with Aashray Prime Properties. Your profile has
            been submitted for personal review by Aniket Jadhav.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-border-light bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1.5">
            Mobile Number (WhatsApp) *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +91 XXXXX XXXXX"
            className="w-full border border-border-light bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1.5">
            Email (Optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-border-light bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1.5">
            Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-border-light bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
          >
            <option>Channel Partner</option>
            <option>Broker</option>
            <option>Real Estate Consultant</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1.5">
            Experience
          </label>
          <select
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full border border-border-light bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
          >
            <option>Fresher / New</option>
            <option>1 – 3 years</option>
            <option>3 – 5 years</option>
            <option>5+ years</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-[0.16em] text-charcoal mb-1.5">
          Brief Note (Optional)
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Areas you specialize in or why you'd like to collaborate..."
          className="w-full border border-border-light bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold resize-none"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3.5 py-2.5">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 bg-ink text-canvas px-7 py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors disabled:opacity-60"
      >
        <Send className="w-3.5 h-3.5" />
        {submitting ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
