"use client";

import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";

import { preferenceSchema, type PreferenceInput } from "@/lib/validation/preferences";

const STORAGE_KEY = "reisezielfinder-preferences";

export function loadPersistedPreferences() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);
    const validated = preferenceSchema.safeParse(parsed);
    return validated.success ? validated.data : null;
  } catch {
    return null;
  }
}

export function usePreferencePersistence(form: UseFormReturn<PreferenceInput>) {
  useEffect(() => {
    const subscription = form.watch((value) => {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    });

    return () => subscription.unsubscribe();
  }, [form]);
}
