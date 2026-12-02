"use client";

/* eslint-disable @next/next/no-img-element -- avatar URLs may be user-uploaded data URLs from the CMS. */
import { useEffect, useRef, useState } from "react";
import DEFAULT_STATE from "../data/defaultState";
import type { IdCardConfig, RoleItem } from "../types/portfolio";

interface LanyardCardProps { pass?: IdCardConfig; roles?: RoleItem[] }
interface Motion { w: number; h: number; rest: number; anchorX: number; anchorY: number; x: number; y: number; vx: number; vy: number }

export default function LanyardCard({ pass = DEFAULT_STATE.hero.pass, roles = DEFAULT_STATE.roles }: LanyardCardProps) {
  const stage = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const motion = useRef<Motion>({ w: 268, h: 306, rest: 215, anchorX: 0, anchorY: 0, x: 0, y: 215, vx: 0, vy: 0 });
  const drag = useRef({ active: false, id: -1, gx: 0, gy: 0, sx: 0, sy: 0, lx: 0, ly: 0, lt: 0, distance: 0, vx: 0, vy: 0 });
  const [view, setView] = useState({ width: 400, height: 475, cardW: 268, cardH: 306, x: 200, y: 215, length: 215, angle: 0 });
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const node = stage.current; if (!node) return;
    const resize = () => { const small = window.matchMedia("(max-width: 767px)").matches; const m = motion.current; m.w = small ? 232 : 268; m.h = small ? 270 : 306; m.rest = small ? 155 : 215; m.anchorX = node.clientWidth / 2; m.anchorY = 0; m.x = m.anchorX; m.y = m.rest; m.vx = 0; m.vy = 0; setView((v) => ({ ...v, width: node.clientWidth, height: node.clientHeight, cardW: m.w, cardH: m.h })); };
    resize(); const observer = new ResizeObserver(resize); observer.observe(node); return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const resetOnScroll = () => { if (window.scrollY > 120) setFlipped(false); };
    window.addEventListener("scroll", resetOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", resetOnScroll);
  }, []);

  useEffect(() => {
    let frame = 0;
    const animate = (now: number) => { const m = motion.current; if (!drag.current.active) { const t = now / 1000; const bx = Math.sin(t * 1.4) * 11 + Math.sin(t * 2.9) * 4; const by = Math.cos(t * 1.9) * 3; m.vx = (m.vx + (m.anchorX + bx - m.x) * .12) * .89; m.vy = (m.vy + (m.anchorY + m.rest + by - m.y) * .14) * .87; m.x += m.vx; m.y += m.vy; } const dx = m.x - m.anchorX; const dy = Math.max(24, m.y - m.anchorY); setView((v) => ({ ...v, x: m.x, y: m.y, length: Math.hypot(dx, dy), angle: Math.atan2(-dx, dy) * 180 / Math.PI })); frame = requestAnimationFrame(animate); };
    frame = requestAnimationFrame(animate); return () => cancelAnimationFrame(frame);
  }, []);

  const point = (event: React.PointerEvent) => { const rect = stage.current?.getBoundingClientRect(); return { x: event.clientX - (rect?.left || 0), y: event.clientY - (rect?.top || 0) }; };
  const onDown = (event: React.PointerEvent<HTMLDivElement>) => { if (event.button !== 0) return; const p = point(event); const m = motion.current; const d = drag.current; d.active = true; d.id = event.pointerId; d.gx = m.x - p.x; d.gy = m.y - p.y; d.sx = event.clientX; d.sy = event.clientY; d.lx = event.clientX; d.ly = event.clientY; d.lt = performance.now(); d.distance = 0; d.vx = 0; d.vy = 0; m.vx = 0; m.vy = 0; setDragging(true); event.currentTarget.setPointerCapture(event.pointerId); event.preventDefault(); };
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => { const d = drag.current; if (!d.active || d.id !== event.pointerId) return; const now = performance.now(); const dt = Math.max(.001, (now - d.lt) / 1000); const p = point(event); const m = motion.current; d.distance = Math.hypot(event.clientX - d.sx, event.clientY - d.sy); d.vx = (event.clientX - d.lx) / dt; d.vy = (event.clientY - d.ly) / dt; d.lx = event.clientX; d.ly = event.clientY; d.lt = now; m.x = p.x + d.gx; m.y = p.y + d.gy; event.preventDefault(); };
  const onUp = (event: React.PointerEvent<HTMLDivElement>) => { const d = drag.current; if (!d.active || d.id !== event.pointerId) return; d.active = false; setDragging(false); motion.current.vx = Math.max(-18, Math.min(18, d.vx / 60)); motion.current.vy = Math.max(-18, Math.min(18, d.vy / 60)); if (Math.hypot(event.clientX - d.sx, event.clientY - d.sy) < 8) setFlipped((value) => !value); if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); };
  const label = pass.strapText.trim() || "BORN TO BE ENGINEER";
  const fontSize = Math.min(6.8, Math.max(4.6, (view.length - 24) / 23));
  const cardStyle = { width: view.cardW, height: view.cardH, left: view.x - view.cardW / 2, top: view.y, transform: "translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) rotateZ(" + view.angle + "deg)" };

  return <div className="hero-art"><div ref={stage} className="lanyard-stage" style={{ overflow: "visible" }}>
    <svg className="lanyard-svg" viewBox={"0 0 " + view.width + " " + view.height} aria-hidden="true"><defs><linearGradient id="fardin-metal" x1="0" x2="1"><stop stopColor="var(--muted)" /><stop offset=".25" stopColor="var(--bg-card)" /><stop offset=".5" stopColor="var(--muted)" /><stop offset=".8" stopColor="var(--bg-card)" /><stop offset="1" stopColor="var(--muted)" /></linearGradient></defs>
      <g transform={"translate(" + view.width / 2 + " 0)"}><circle r="9" fill="url(#fardin-metal)" stroke="var(--ink)" strokeWidth="2" /><circle r="4" fill="var(--bg-paper)" stroke="var(--muted)" /></g>
      <g transform={"translate(" + view.width / 2 + " 0) rotate(" + view.angle + ")"}><rect x="-12" y="0" width="24" height={view.length} rx="3" fill="var(--ink)" /><path d={"M-9 4V" + Math.max(4, view.length - 4)} stroke="var(--accent-primary)" strokeWidth="1.4" strokeDasharray="4 5" /><path d={"M9 4V" + Math.max(4, view.length - 4)} stroke="var(--accent-primary)" strokeWidth="1.4" strokeDasharray="4 5" /><text x="0" y={view.length / 2} fill="var(--accent-primary)" fontFamily="var(--font-mono), monospace" fontSize={fontSize} fontWeight="700" letterSpacing=".9" textAnchor="middle" dominantBaseline="central" transform={"rotate(90 0 " + view.length / 2 + ")"}>{label}</text></g>
      <g transform={"translate(" + view.x + " " + view.y + ") rotate(" + view.angle + ")"}><ellipse rx="9" ry="13" fill="none" stroke="url(#fardin-metal)" strokeWidth="4" /><path d="M0 11v9c0 5 8 6 10 1l-1-5" fill="none" stroke="var(--muted)" strokeWidth="4" strokeLinecap="round" /><path d="M-2 15h6" stroke="var(--ink)" strokeWidth="2" /></g>
    </svg>
      <div ref={rig} className={"id-card-rig" + (dragging ? " dragging" : "")} style={cardStyle} role="button" tabIndex={0} aria-label="Interactive identity pass. Drag to swing or tap to flip." onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setFlipped((value) => !value); } }}>
      <div className="id-card-flipper" style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}><article className="id-face id-face-front pass-face pass-front"><div className="pass-top"><span>FARDIN.DEV</span><span className="pass-chip">{pass.frontText}</span></div><div className="micro">{pass.idCode}</div><div className="pass-main"><div className="portrait">{pass.photo ? <img src={pass.photo} alt="Fardin portrait" /> : <b>F</b>}</div><div><div className="pass-name">{pass.name}</div><div className="pass-role">{pass.role}</div><div className="pass-badges">{roles.map((role, index) => <span key={role.key + "-" + index} style={{ background: role.color, color: role.textColor }}>{role.shortCode}</span>)}</div></div></div><div className="pass-footer"><div><div>{pass.location}</div><div className="availability"><i /> <span>{pass.status}</span></div></div><div className="signature">{pass.signature}</div></div></article>
        <article className="id-face id-face-back pass-face pass-back"><div className="pass-top"><span>FARDIN.DEV</span><span className="pass-chip">CLEARANCE A</span></div><div className="back-title">{pass.backText}</div><div className="back-line"><b>ACTIVE FOCUS</b><br />{pass.focus}</div><div className="back-line"><b>MISSION</b><br />{pass.mission}</div><div className="barcode" /><div className="pass-footer"><div>ISSUED <b>2026</b></div><div className="signature">F / VERIFIED</div></div></article></div>
    </div></div></div>;
}





