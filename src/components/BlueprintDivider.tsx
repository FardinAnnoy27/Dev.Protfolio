"use client";

import { useEffect, useState } from "react";
import type { RoleItem } from "../types/portfolio";

interface BlueprintDividerProps { left?: string; right?: string; roles: RoleItem[] }

export default function BlueprintDivider({ left = "SYSTEM / 01", right = "GRID // 00", roles }: BlueprintDividerProps) {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let frame = 0;
    let next = { x: 0, y: 0 };
    const publish = () => { frame = 0; setCursor({ x: Math.round(next.x), y: Math.round(next.y) }); };
    const move = (event: Event) => {
      next = { x: "pageX" in event ? (event as PointerEvent).pageX : 0, y: "pageY" in event ? (event as PointerEvent).pageY : 0 };
      if (!frame) frame = window.requestAnimationFrame(publish);
    };
    const scroll = () => { if (!frame) frame = window.requestAnimationFrame(publish); };
    window.addEventListener("pointermove", move);
    window.addEventListener("mousemove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("mousemove", move); window.removeEventListener("scroll", scroll); if (frame) window.cancelAnimationFrame(frame); };
  }, []);
  return <div className="blueprint-divider" aria-hidden="true">
    <div className="blueprint-left"><svg className="blueprint-cross" viewBox="0 0 18 18"><path d="M9 1v16M1 9h16" stroke="var(--ink)" strokeWidth="2" /></svg><span className="blueprint-tag">{left}</span></div>
    <div className="blueprint-spectrum">{roles.map((role, index) => <i key={role.key + "-" + index} style={{ background: role.color }} />)}</div>
    <div className="blueprint-right"><span className="blueprint-coord">X:{String(cursor.x).padStart(4, "0")} / Y:{String(cursor.y).padStart(4, "0")}</span><span className="blueprint-tag">{right}</span><svg className="blueprint-cross" viewBox="0 0 18 18"><path d="M9 1v16M1 9h16" stroke="var(--ink)" strokeWidth="2" /></svg></div>
  </div>;
}



