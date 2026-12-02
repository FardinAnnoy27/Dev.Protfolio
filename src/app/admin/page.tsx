"use client";

import { useEffect, useState } from "react";
import AdminConsole from "../../components/AdminConsole";
import DEFAULT_STATE from "../../data/defaultState";
import type { AppState } from "../../types/portfolio";

const STORAGE_KEY = "fardin_portfolio_cms_v32";

function clone<T>(value: T): T { return JSON.parse(JSON.stringify(value)) as T; }
function loadState(): AppState {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? { ...clone(DEFAULT_STATE), ...(JSON.parse(saved) as Partial<AppState>) } : clone(DEFAULT_STATE);
  } catch { return clone(DEFAULT_STATE); }
}

export default function AdminPage() {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const syncTheme = (next: AppState) => {
      const root = document.documentElement;
      root.style.setProperty("--bg-paper", next.theme.paper); root.style.setProperty("--paper", next.theme.paper);
      root.style.setProperty("--bg-card", next.theme.card); root.style.setProperty("--card", next.theme.card);
      root.style.setProperty("--bg-cream", next.theme.cream); root.style.setProperty("--cream", next.theme.cream);
      root.style.setProperty("--ink", next.theme.ink); root.style.setProperty("--accent-primary", next.theme.accent); root.style.setProperty("--accent", next.theme.accent);
      root.style.setProperty("--footer-bg", next.theme.footerBg); root.style.setProperty("--footer-text", next.theme.footerText);
      root.classList.toggle("grid-background", next.theme.grid); document.body.style.backgroundColor = next.theme.paper; document.body.style.color = next.theme.ink;
    };
    const timer = window.setTimeout(() => { const next = loadState(); setState(next); syncTheme(next); setReady(true); }, 0);
    const sync = () => { const current = loadState(); setState(current); syncTheme(current); };
    window.addEventListener("storage", sync); window.addEventListener("focus", sync);
    return () => { window.clearTimeout(timer); window.removeEventListener("storage", sync); window.removeEventListener("focus", sync); };
  }, []);

  const update = (next: AppState) => { setState(next); window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
  if (!ready) return <main className="admin-route" aria-busy="true" />;
  return <AdminConsole state={state} onChange={update} fullPage />;
}
