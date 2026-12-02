"use client";

import { FormEvent, useState } from "react";
import BlueprintDivider from "./BlueprintDivider";
import DetailModal from "./DetailModal";
import LanyardCard from "./LanyardCard";
import DEFAULT_STATE from "../data/defaultState";
import type { AppState, LearningPath, ProjectItem, ResearchPaper } from "../types/portfolio";
import { normalizeExternalUrl } from "../lib/links";

interface SectionsProps { appState?: AppState; onChangeState?: (next: AppState) => void }
type Selected = { item: ProjectItem | ResearchPaper | LearningPath; kind: "project" | "research" | "learning" } | null;
type DetailItem = ProjectItem | ResearchPaper | LearningPath;

export default function Sections({ appState = DEFAULT_STATE, onChangeState }: SectionsProps) {
  const [selected, setSelected] = useState<Selected>(null);
  const [contactSent, setContactSent] = useState(false);
  const [inquiryType, setInquiryType] = useState(appState.contact.inquiryOptions[0] || "General");
  const [copied, setCopied] = useState(false);
  const [projectFilter, setProjectFilter] = useState("ALL");
  const open = (item: DetailItem, kind: NonNullable<Selected>["kind"]) => setSelected({ item, kind });
  const copyEmail = async () => { try { await navigator.clipboard.writeText(appState.contact.email); } catch { const input = document.createElement("textarea"); input.value = appState.contact.email; document.body.appendChild(input); input.select(); document.execCommand("copy"); input.remove(); } setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  const projectCategories = ["ALL", ...Array.from(new Set(appState.projects.map((project) => project.category.toUpperCase())))];
  const filteredProjects = projectFilter === "ALL" ? appState.projects : appState.projects.filter((project) => project.category.toUpperCase() === projectFilter);
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = { name: String(form.get("name") || ""), email: String(form.get("email") || ""), type: inquiryType, message: String(form.get("message") || ""), date: new Date().toISOString(), read: false };
    onChangeState?.({ ...appState, inbox: [...appState.inbox, message] });
    event.currentTarget.reset();
    setContactSent(true);
    window.setTimeout(() => setContactSent(false), 3500);
  };
  return <>
    <main id="top">
      <section className="hero"><div className="wrap hero-grid"><div><div className="status"><i /> <span>{appState.hero.status}</span></div><h1>{appState.hero.headline}</h1><p className="hero-copy">{appState.hero.bio}</p><div className="hero-actions">{appState.hero.ctas.map((cta) => <a className="btn dark" href={cta.url} key={cta.label}>{cta.label}</a>)}<button className="btn" type="button" onClick={copyEmail}>{copied ? "✓ COPIED" : "COPY EMAIL"}</button><a className="btn" href={appState.hero.cvUrl || "/Fardin_CV.pdf"} download>DOWNLOAD CV ↘</a></div><div className="role-pills">{appState.roles.map((role, index) => <span className={"pill " + role.key} style={{ background: role.color, color: role.textColor }} key={role.key + "-" + index}>{role.name}</span>)}</div><div className="stats">{appState.hero.stats.map((stat) => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></div><LanyardCard pass={appState.hero.pass} roles={appState.roles} /></div></section>
      <BlueprintDivider left="PERSON / 01" right="ABOUT // 01" roles={appState.roles} />
      <section className="section" id="about"><div className="wrap"><div className="section-head"><div className="eyebrow">{"// THE PERSON"}</div><h2>One perspective.<br />Five ways to build.</h2><p>{appState.about}</p></div><div className="role-grid">{appState.roles.map((role, index) => <article className={"role-card " + role.key} style={{ ["--role-color" as string]: role.color }} key={role.key + "-" + index}><header><span>{role.shortCode}</span>{role.name}</header><p>{role.summary}</p></article>)}</div></div></section>
      <BlueprintDivider left="TOOLKIT / 02" right="SKILLS // 02" roles={appState.roles} />
      <section className="section" id="skills"><div className="wrap"><div className="section-head"><div className="eyebrow">{"// TOOLKIT"}</div><h2>Tools for meaningful work.</h2><p>Capabilities across delivery, product engineering, AI, research and reliable software systems.</p></div><div className="skill-grid">{appState.skills.map((skill) => <article className="skill-card" key={skill.name}><div className="skill-top"><span>{skill.name}</span><small>{skill.level}%</small></div><div className="meter"><i style={{ width: skill.level + "%", background: skill.color }} /></div><p>{skill.detail}</p></article>)}</div></div></section>
      <BlueprintDivider left="WORK / 03" right="PROJECTS // 03" roles={appState.roles} />
      <section className="section" id="projects"><div className="wrap"><div className="section-head"><div className="eyebrow">{"// SELECTED WORK"}</div><h2>From brief to shipped product.</h2><p>Selected product, engineering and applied AI work.</p><div className="filters" role="group" aria-label="Project categories">{projectCategories.map((category) => <button className={"filter" + (projectFilter === category ? " active" : "")} type="button" key={category} onClick={() => setProjectFilter(category)}>{category} ({category === "ALL" ? appState.projects.length : appState.projects.filter((project) => project.category.toUpperCase() === category).length})</button>)}</div></div><div className="project-grid">{filteredProjects.map((project) => <article className="project-card" key={project.title} onClick={() => open(project, "project")}><div className={"project-cover cover-art " + project.tone}>{project.art}</div><div className="card-meta"><span>{project.category}</span><span>{project.discipline.toUpperCase()}</span></div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-footer"><div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><div className="card-actions"><button className="btn small" type="button" onClick={(event) => { event.stopPropagation(); open(project, "project"); }}>OPEN CASE STUDY ↗</button></div></div></article>)}</div></div></section>
      <BlueprintDivider left="EVIDENCE / 04" right="RESEARCH // 04" roles={appState.roles} />
      <section className="section" id="research"><div className="wrap"><div className="section-head"><div className="eyebrow">{"// PUBLICATIONS"}</div><h2>Research with a builder&apos;s mindset.</h2><p>Research questions explored through reproducible experiments and computational methods.</p></div><div className="paper-grid">{appState.papers.map((paper) => <article className="paper-card" key={paper.title}><div className="card-meta"><span>{paper.venue}</span><span className="status-badge">{paper.status}</span></div><h3>{paper.title}</h3><p>{paper.abstract}</p><div className="research-action"><button className="btn small" type="button" onClick={() => open(paper, "research")}>READ RESEARCH ↗</button></div></article>)}</div></div></section>
      <BlueprintDivider left="PATH / 05" right="EXPERIENCE // 05" roles={appState.roles} />
      <section className="section" id="experience"><div className="wrap timeline-layout"><div className="timeline-sticky"><div className="eyebrow">{"// TIMELINE"}</div><h2>Experience across disciplines.</h2><p className="muted">Connecting people, technical systems and evidence-led execution.</p></div><div className="timeline-list">{appState.experience.map((experience) => <article className="timeline-card" key={experience.date + experience.role}><div className="timeline-date">{experience.date}</div><div><h3>{experience.role}</h3><p className="mono">{experience.company}</p><p>{experience.description}</p><ul>{experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div></article>)}</div></div></section>
      <BlueprintDivider left="STUDY / 06" right="LEARNING // 06" roles={appState.roles} />
      <section className="section" id="learning"><div className="wrap"><div className="section-head"><div className="eyebrow">{"// LEARNING ROADMAP"}</div><h2>Always building the next layer.</h2><p>Active learning paths with transparent milestones and progress.</p></div><div className="learning-grid">{appState.learning.map((path) => <article className="learning-card" key={path.title}><div className="focus">{path.focus}</div><h3>{path.title}</h3><p>{path.description}</p><div className="learning-footer"><div className="progress-row"><span>PROGRESS</span><span>{path.steps.filter((step) => step.status === "completed").length}/{path.steps.length}</span></div><div className="progress"><i style={{ width: (path.steps.filter((step) => step.status === "completed").length / path.steps.length) * 100 + "%" }} /></div><button className="btn small" type="button" onClick={() => open(path, "learning")}>VIEW PATH ↗</button></div></article>)}</div></div></section>
      <BlueprintDivider left="CONTACT / 07" right="INITIATE // 07" roles={appState.roles} />
      <section className="section" id="contact"><div className="wrap contact-grid"><div className="section-head"><div className="eyebrow">{"// INITIATE CONTACT"}</div><h2>{appState.contact.headline || "Have a useful problem?"}</h2><p>Tell me what you&apos;re building and where you want a thoughtful technical partner.</p><div className="contact-details"><p className="mono">{appState.contact.email}</p><button className="btn small" type="button" onClick={copyEmail}>{copied ? "✓ COPIED" : "COPY EMAIL"}</button><p className="mono">{appState.contact.location} · {appState.contact.responseSla}</p><div className="choice-row">{appState.contact.inquiryOptions.map((option) => <span key={option}>{option}</span>)}</div></div></div><form className="contact-form" onSubmit={submitContact}><div className="field"><label htmlFor="contact-name">NAME</label><input id="contact-name" name="name" type="text" required /></div><div className="field"><label htmlFor="contact-email">EMAIL</label><input id="contact-email" name="email" type="email" required /></div><fieldset className="field inquiry-field"><legend>INQUIRY TYPE</legend><div className="inquiry-toggle-row" role="radiogroup" aria-label="Inquiry type">{appState.contact.inquiryOptions.map((option) => <button type="button" role="radio" aria-checked={inquiryType === option} className="inquiry-toggle" key={option} onClick={() => setInquiryType(option)}>{option}</button>)}</div></fieldset><div className="field"><label htmlFor="contact-message">MESSAGE</label><textarea id="contact-message" name="message" required /></div>{contactSent && <div className="form-success" role="status">MESSAGE RECEIVED — I&apos;LL BE IN TOUCH.</div>}<button className="btn dark" type="submit">SEND MESSAGE ↗</button></form></div></section>
    </main>
    <footer className="site-footer"><div className="wrap"><div className="footer-top"><div><span className="footer-pill">{appState.footer.pill}</span><h2 className="footer-title">{appState.footer.headline}</h2><p className="footer-bio">{appState.footer.bio}</p></div><div className="socials">{appState.footer.socials.map((social) => { const href = normalizeExternalUrl(social.url); return <a className="social-btn" href={href} key={social.label}>{social.label} ↗</a>; })}</div></div><div className="footer-bottom"><span>{appState.footer.copyright}</span><span>FARDIN.DEV · UTC+6</span></div></div></footer>
    <DetailModal item={selected?.item || null} kind={selected?.kind || null} onClose={() => setSelected(null)} />
    <div className={"toast" + (copied ? " show" : "")} role="status" aria-live="polite">EMAIL COPIED · {appState.contact.email}</div>
  </>;
}



