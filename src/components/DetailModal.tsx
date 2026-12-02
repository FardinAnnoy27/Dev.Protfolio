"use client";

import { useEffect, useRef } from "react";
import type { LearningPath, ProjectItem, ResearchPaper } from "../types/portfolio";

type DetailItem = ProjectItem | ResearchPaper | LearningPath;
type DetailKind = "project" | "research" | "learning";

interface DetailModalProps { item: DetailItem | null; kind: DetailKind | null; onClose: () => void }

export default function DetailModal({ item, kind, onClose }: DetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!item) return; closeRef.current?.focus(); const escape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; document.addEventListener("keydown", escape); const previous = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", escape); document.body.style.overflow = previous; }; }, [item, onClose]);
  if (!item || !kind) return null;
  const title = kind === "project" ? (item as ProjectItem).title : kind === "research" ? (item as ResearchPaper).title : (item as LearningPath).title;
  return <div className="modal-backdrop open" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
      <button ref={closeRef} className="modal-close" type="button" aria-label="Close details" onClick={onClose}>✕</button>
      <div className="eyebrow">{"// " + kind.toUpperCase() + " DETAIL"}</div><h2 id="detail-modal-title">{title}</h2>
      {kind === "project" && <ProjectDetail item={item as ProjectItem} />}
      {kind === "research" && <ResearchDetail item={item as ResearchPaper} />}
      {kind === "learning" && <LearningDetail item={item as LearningPath} />}
    </section>
  </div>;
}

function ProjectDetail({ item }: { item: ProjectItem }) { return <div className="modal-grid"><div className="modal-block"><h4>OVERVIEW</h4><p>{item.description}</p><div className="tag-list">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div><div className="modal-block"><h4>PROBLEM</h4><p>{item.problem}</p><h4>SOLUTION</h4><p>{item.solution}</p><h4>OUTCOMES</h4><p>{item.outcomes}</p></div></div>; }
function ResearchDetail({ item }: { item: ResearchPaper }) { return <div className="modal-grid"><div className="modal-block"><h4>{item.venue.toUpperCase()} · {item.year}</h4><p>{item.abstract}</p><span className="status-badge">{item.status}</span></div><div className="modal-block"><h4>METHODOLOGY</h4><p>{item.methodology}</p><h4>FINDINGS</h4><p>{item.findings}</p><p className="mono">{item.citation}</p></div></div>; }
function LearningDetail({ item }: { item: LearningPath }) { return <div className="modal-block"><div className="focus">{item.focus}</div><p>{item.description}</p>{item.steps.map((step, index) => <div className={"milestone " + step.status} key={step.title}><strong>{String(index + 1).padStart(2, "0")} · {step.status.toUpperCase()}</strong><p>{step.title}</p></div>)}</div>; }



