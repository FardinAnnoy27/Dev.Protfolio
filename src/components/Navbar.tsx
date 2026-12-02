"use client";

import { useEffect, useState } from "react";
import type { AppState } from "../types/portfolio";

type HeaderConfig = AppState["header"];

interface NavbarProps { header?: HeaderConfig }

const FALLBACK_HEADER: HeaderConfig = {
  brand: "FARDIN.DEV", timezone: "Asia/Dhaka", timezoneLabel: "UTC+6",
  navLabels: ["About", "Skills", "Projects", "Research", "Experience", "Learning", "Contact"],
  marquee: ["PROJECT LEADERSHIP", "WEB APP ENGINEERING", "APPLIED AI SYSTEMS", "COMPUTATIONAL RESEARCH", "SOFTWARE ENGINEERING"],
};

export default function Navbar({ header = FALLBACK_HEADER }: NavbarProps) {
  const [time, setTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-GB", { timeZone: header.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    update(); const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [header.timezone]);
  const navItems = header.navLabels.slice(0, 7);
  return <>
    <header className="site-header"><div className="wrap nav">
      <a className="brand" href="#top" aria-label={header.brand + " home"}>{header.brand}</a>
      <nav className="nav-links" aria-label="Primary navigation">{navItems.map((label) => <a key={label} href={"#" + label.toLowerCase()}>{label}</a>)}<a href="#contact">LET&apos;S TALK ↗</a></nav>
      <div className="nav-right"><span className="clock" aria-label={header.timezoneLabel + " local time"}>{header.timezoneLabel}{time ? " · " + time : ""}</span><a className="btn dark small" href="#contact">LET&apos;S TALK ↗</a><button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? "CLOSE Ã—" : "MENU +"}</button></div>
    </div><div id="mobile-navigation" className={"mobile-drawer" + (menuOpen ? " open" : "")}>{navItems.map((label) => <a key={label} href={"#" + label.toLowerCase()} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>LET&apos;S TALK ↗</a></div></header>
    <div className="marquee" aria-label="Portfolio disciplines"><div className="marquee-track">{[...header.marquee, ...header.marquee].map((item, index) => <span key={item + index}>{item} ✳</span>)}</div></div>
  </>;
}



