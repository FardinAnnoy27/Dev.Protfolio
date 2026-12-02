"use client";

import { useEffect, useRef } from "react";
import type { LearningPath, ProjectItem, ResearchPaper } from "../types/portfolio";
import { normalizeExternalUrl } from "../lib/links";

type DetailItem = ProjectItem | ResearchPaper | LearningPath;
type DetailKind = "project" | "research" | "learning";

interface DetailModalProps { item: DetailItem | null; kind: DetailKind | null; onClose: () => void }

export default function DetailModal({ item, kind, onClose }: DetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!item) return; closeRef.current?.focus(); const escape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; document.addEventListener("keydown", escape); const previous = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", escape); document.body.style.overflow = previous; }; }, [item, onClose]);
  if (!item || !kind) return null;
  const title = kind === "project" ? (item as ProjectItem).title : kind === "research" ? (item as ResearchPaper).title : (item as LearningPath).title;
  return <div className="modal-backdrop open" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className={"modal" + (kind === "project" || kind === "research" ? " detail-drawer" : "")} role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
      <button ref={closeRef} className="modal-close" type="button" aria-label="Close details" onClick={onClose}>✕</button>
      <div className="eyebrow">{"// " + kind.toUpperCase() + " DETAIL"}</div><h2 id="detail-modal-title">{title}</h2>
      {kind === "project" && <ProjectDetail item={item as ProjectItem} />}
      {kind === "research" && <ResearchDetail item={item as ResearchPaper} />}
      {kind === "learning" && <LearningDetail item={item as LearningPath} />}
    </section>
  </div>;
}

function ProjectDetail({ item }: { item: ProjectItem }) { return <div className="modal-grid"><div className="modal-block"><h4>PROBLEM / CONTEXT</h4><p>{item.problem || item.summary}</p><h4>OVERVIEW</h4><p>{item.description || item.summary}</p><div className="tag-list">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div><div className="modal-block"><h4>APPROACH / ARCHITECTURE</h4><p>{item.solution || item.description || item.summary}</p><h4>KEY OUTCOMES</h4><p>{item.outcomes || item.summary}</p><div className="card-actions">{item.live && <a className="btn small" href={normalizeExternalUrl(item.live)}>LIVE ↗</a>}{item.github && <a className="btn small" href={normalizeExternalUrl(item.github)}>GITHUB ↗</a>}</div></div></div>; }
function ResearchDetail({ item }: { item: ResearchPaper }) { return <div className="modal-grid"><div className="modal-block"><h4>{item.venue.toUpperCase()} · {item.year}</h4><p>{item.abstract}</p><span className="status-badge">{item.status}</span><div className="tag-list">{(item.tags || []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div><div className="modal-block"><h4>APPROACH / METHODOLOGY</h4><p>{item.methodology || item.abstract}</p><h4>KEY FINDINGS</h4><p>{item.findings || item.abstract}</p><p className="mono">{item.citation}</p>{item.url && <div className="card-actions"><a className="btn small" href={normalizeExternalUrl(item.url)}>PAPER ↗</a></div>}</div></div>; }
function LearningDetail({ item }: { item: LearningPath }) { return <div className="modal-block"><div className="focus">{item.focus}</div><p>{item.description}</p>{item.steps.map((step, index) => <div className={"milestone " + step.status} key={step.title}><strong>{String(index + 1).padStart(2, "0")} · {step.status.toUpperCase()}</strong><p>{step.title}</p></div>)}</div>; }



