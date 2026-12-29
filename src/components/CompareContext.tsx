"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { PropertyRecord } from "@/types";

interface CompareContextValue {
  items: PropertyRecord[];
  addToCompare: (property: PropertyRecord) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isComparing: (id: string) => boolean;
}

const CompareContext = createContext<CompareContextValue | null>(null);
const STORAGE_KEY = "aashray_compare_properties";
const MAX_COMPARE = 4;

export function CompareProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<PropertyRecord[]>([]);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && typeof window.localStorage?.getItem === "function") {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setItems(parsed.slice(0, MAX_COMPARE));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && typeof window.localStorage?.setItem === "function") {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      }
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addToCompare = (property: PropertyRecord) => {
    setItems((prev) => {
      if (prev.some((p) => p.id === property.id)) return prev;
      if (prev.length >= MAX_COMPARE) {
        return [...prev.slice(1), property];
      }
      return [...prev, property];
    });
  };

  const removeFromCompare = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const clearCompare = () => setItems([]);

  const isComparing = (id: string) => items.some((p) => p.id === id);

  return (
    <CompareContext.Provider
      value={{ items, addToCompare, removeFromCompare, clearCompare, isComparing }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used inside CompareProvider");
  }
  return ctx;
}
