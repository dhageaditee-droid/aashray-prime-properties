"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock, Shield } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-ink flex flex-col justify-center items-center p-5">
      <div className="w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-graphite hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Website</span>
        </Link>

        <div className="bg-canvas border border-stone rounded-3xl p-8 sm:p-10 shadow-[0_16px_50px_rgba(28,27,25,0.06)] space-y-6">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-ink text-canvas flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
                Aashray Prime Properties
              </div>
              <h1 className="font-display font-bold text-3xl tracking-[-0.03em] text-ink mt-1">
                Admin Portal
              </h1>
            </div>
            <p className="text-xs text-graphite leading-relaxed">
              Sign in to manage verified properties, enquiries, leads, testimonials, and website
              content.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink mb-1.5">Admin Email</label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@aashrayprime.local"
                className="w-full bg-ivory/60 border border-stone rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:border-ink"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-ink mb-1.5">Password</label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-ivory/60 border border-stone rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:border-ink"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-3.5 py-2.5">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-ink text-canvas py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors disabled:opacity-60"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{loading ? "Signing in..." : "Sign In Securely"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
