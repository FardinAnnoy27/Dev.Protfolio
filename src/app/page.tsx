"use client";

/* eslint-disable @next/next/no-location-assign-relative-destination -- required popup-blocked fallback. */
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sections from "../components/Sections";
import ScrollProgress from "../components/ScrollProgress";
import DEFAULT_STATE from "../data/defaultState";
import type { AppState } from "../types/portfolio";

const STORAGE_KEY = "fardin_portfolio_cms_v32";
const LEGACY_TEXT_REPLACEMENTS: Array<[string, string]> = [
  [String.fromCharCode(0xe2, 0x20ac, 0x201d), "—"], [String.fromCharCode(0xe2, 0x20ac, 0x2013), "–"],
  [String.fromCharCode(0xe2, 0x2020, 0x2014), "↗"], [String.fromCharCode(0xe2, 0x0153, 0x2022), "✕"],
  [String.fromCharCode(0xe2, 0x0153, 0x201c), "✓"], [String.fromCharCode(0xe2, 0x20ac, 0x2122), "’"],
  [String.fromCharCode(0xe2, 0x20ac, 0x0153), "“"], [String.fromCharCode(0xe2, 0x20ac, 0x00a6), "…"],
  [String.fromCharCode(0xc2, 0x00b7), "·"], [String.fromCharCode(0xc2, 0x00b0), "°"],
  [String.fromCharCode(0xe2, 0x20ac), "”"],
];
function cleanLegacyText(value: string): string { return LEGACY_TEXT_REPLACEMENTS.reduce((text, [bad, good]) => text.split(bad).join(good), value); }

function clone<T>(value: T): T { return JSON.parse(JSON.stringify(value)) as T; }

function sanitizeState(saved: unknown): AppState {
  const next = { ...clone(DEFAULT_STATE), ...(saved && typeof saved === "object" ? saved : {}) } as AppState;
  const seen = new Set<string>();
  next.roles = (Array.isArray(next.roles) ? next.roles : DEFAULT_STATE.roles).map((role, index) => {
    const base = String(role.key || "role");
    let key = base;
    let suffix = 1;
    while (seen.has(key)) key = base + "-" + suffix++;
    seen.add(key);
    return { ...role, key: key || "role-" + Date.now() + "-" + index };
  });
  next.adminPassword = next.adminPassword || "admin123";
  return next;
}

export default function Home() {
  const [appState, setAppState] = useState<AppState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) setAppState(sanitizeState(JSON.parse(cleanLegacyText(saved))));
      } catch {
        setAppState(clone(DEFAULT_STATE));
      } finally { setHydrated(true); }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const syncFromBrowser = () => {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try { setAppState(sanitizeState(JSON.parse(cleanLegacyText(saved)))); } catch { /* retain current state */ }
      }
    };
    window.addEventListener("storage", syncFromBrowser);
    window.addEventListener("focus", syncFromBrowser);
    return () => { window.removeEventListener("storage", syncFromBrowser); window.removeEventListener("focus", syncFromBrowser); };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    const root = document.documentElement;
    root.style.setProperty("--bg-paper", appState.theme.paper);
    root.style.setProperty("--paper", appState.theme.paper);
    root.style.setProperty("--bg-card", appState.theme.card);
    root.style.setProperty("--card", appState.theme.card);
    root.style.setProperty("--bg-cream", appState.theme.cream);
    root.style.setProperty("--cream", appState.theme.cream);
    root.style.setProperty("--ink", appState.theme.ink);
    root.style.setProperty("--accent-primary", appState.theme.accent);
    root.style.setProperty("--accent", appState.theme.accent);
    root.style.setProperty("--footer-bg", appState.theme.footerBg);
    root.style.setProperty("--footer-text", appState.theme.footerText);
    root.style.setProperty("--grid-line", "color-mix(in srgb, " + appState.theme.ink + " 4.5%, transparent)");
    document.body.style.backgroundColor = appState.theme.paper;
    document.body.style.color = appState.theme.ink;
    root.classList.toggle("grid-background", appState.theme.grid);
  }, [appState, hydrated]);

  useEffect(() => {
    const open = (event: KeyboardEvent) => {
      if (event.altKey && event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        const win = window.open("/admin", "_blank");
        // The requested fallback is intentionally a hard navigation when popups are blocked.
        if (!win) window.location.href = "/admin";
      }
    };
    window.addEventListener("keydown", open);
    return () => window.removeEventListener("keydown", open);
  }, []);

  const handleStateChange = (next: AppState) => {
    setAppState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  };

  return <>
    <ScrollProgress />
    <Navbar header={appState.header} />
    <Sections appState={appState} onChangeState={handleStateChange} />
  </>;
}





