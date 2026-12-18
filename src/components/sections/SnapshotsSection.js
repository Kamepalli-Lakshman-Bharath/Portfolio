"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Film,
  Layers,
  MapPin,
  ShoppingBag,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

const FILTER_OPTIONS = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Next.js & Full Stack" },
  { id: "python", label: "Python & AI" },
  { id: "mern", label: "MERN & React" },
];

const PREVIEW_META = {
  "ai-cad": {
    icon: Cpu,
    badge: "OCR · Celery + Redis",
    accent: "#FF5D47",
    bars: [78, 92, 65, 88],
    metrics: ["PDF Sheets", "Door AI", "Async Queue"],
  },
  lms: {
    icon: BookOpen,
    badge: "Django REST · Firebase",
    accent: "#FFB020",
    bars: [85, 72, 94, 80],
    metrics: ["Live Batches", "Quizzes", "CloudFront"],
  },
  realestate: {
    icon: MapPin,
    badge: "Next.js · Cognito · Stripe",
    accent: "#FF5D47",
    bars: [90, 68, 84, 96],
    metrics: ["Map Search", "RBAC Auth", "Admin Grid"],
  },
  mvp: {
    icon: Layers,
    badge: "React · Node.js",
    accent: "#FFB020",
    bars: [70, 86, 76, 91],
    metrics: ["Onboarding", "REST API", "Modular UI"],
  },
  nextjs: {
    icon: Terminal,
    badge: "App Router · TypeScript",
    accent: "#FF5D47",
    bars: [88, 95, 79, 84],
    metrics: ["RSC", "Type-Safe", "Vercel Edge"],
  },
  ecommerce: {
    icon: ShoppingBag,
    badge: "MERN · Cart Persistence",
    accent: "#FFB020",
    bars: [74, 89, 82, 93],
    metrics: ["Catalog", "Cart State", "Express API"],
  },
  movies: {
    icon: Film,
    badge: "React · REST Discovery",
    accent: "#FF5D47",
    bars: [82, 76, 91, 69],
    metrics: ["Trending", "Genre Filter", "Live Search"],
  },
  analytics: {
    icon: BarChart3,
    badge: "Python · EV Telemetry",
    accent: "#FFB020",
    bars: [64, 79, 88, 97],
    metrics: ["EV Range", "Adoption", "Datasets"],
  },
};

function ProjectVisualPreview({ project, modal = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className={modal ? undefined : "project-image"}
        style={
          modal
            ? {
                width: "100%",
                maxHeight: "240px",
                objectFit: "cover",
                objectPosition: "top center",
                borderBottom: "1px solid var(--border-subtle)",
              }
            : undefined
        }
        loading={modal ? "eager" : "lazy"}
      />
    );
  }

  const meta = PREVIEW_META[project.previewVariant] ?? PREVIEW_META.nextjs;
  const Icon = meta.icon;

  return (
    <div
      style={{
        width: "100%",
        height: modal ? "210px" : "100%",
        background:
          "radial-gradient(circle at 80% 18%, rgba(255,93,71,0.16), transparent 55%), radial-gradient(circle at 18% 85%, rgba(255,176,32,0.12), transparent 55%), #121218",
        padding: "14px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderBottom: modal ? "1px solid var(--border-subtle)" : undefined,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          paddingBottom: "8px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgba(255,255,255,0.22)" }} />
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgba(255,255,255,0.22)" }} />
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "rgba(255,255,255,0.22)" }} />
        </div>
        <span
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "10px",
            color: "var(--ink-muted)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "9999px",
            padding: "2px 9px",
            maxWidth: "70%",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {project.previewHost || project.title}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "10px",
          alignItems: "center",
          margin: "8px 0",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              color: meta.accent,
              fontSize: "11px",
              fontWeight: 600,
              marginBottom: "8px",
            }}
          >
            <Icon size={14} />
            <span style={{ color: "var(--ink-primary)" }}>{meta.badge}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            {meta.metrics.map((m) => (
              <div
                key={m}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "10px",
                  color: "var(--ink-secondary)",
                }}
              >
                <span>{m}</span>
                <Activity size={10} style={{ color: meta.accent }} />
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "10px",
            padding: "10px",
            height: "100%",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "6px",
            minHeight: "82px",
          }}
        >
          {meta.bars.map((pct, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${pct}%`,
                borderRadius: "5px 5px 2px 2px",
                background:
                  i === meta.bars.length - 1
                    ? "var(--accent-gradient)"
                    : "rgba(255,255,255,0.12)",
              }}
            />
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "10px",
          color: "var(--ink-muted)",
        }}
      >
        <span>READY · PRODUCTION</span>
        <span style={{ color: "#86efac" }}>● 200 OK</span>
      </div>
    </div>
  );
}

export default function SnapshotsSection() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="snapshots" className="section-wrapper">
      <div className="cs-container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-kicker">
                Selected Work · Live on Vercel &amp; GitHub
              </p>
              <h2 className="section-title">Featured Projects</h2>
            </div>
            <span className="section-subtitle">
              {filteredProjects.length} of {projects.length} public &amp; deployed
              builds
            </span>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter projects by stack"
          >
            {FILTER_OPTIONS.map((tab) => {
              const count =
                tab.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === tab.id).length;
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`filter-tab ${active ? "is-active" : ""}`}
                >
                  <span>{tab.label}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      opacity: active ? 0.85 : 0.65,
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={Math.min(idx * 65, 260)}>
              <SpotlightCard
                style={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <div className="project-media">
                  {project.featured && (
                    <span className="project-featured-pill">
                      <Sparkles size={11} />
                      <span>Featured</span>
                    </span>
                  )}
                  <ProjectVisualPreview project={project} />
                  {project.image && <div className="project-media-overlay" />}
                </div>

                <div className="project-body">
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-footer">
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-coral"
                          style={{ padding: "7px 14px", fontSize: "12.5px" }}
                        >
                          <span>Live App</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost"
                          style={{ padding: "7px 13px", fontSize: "12.5px" }}
                        >
                          <Code2 size={13} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        fontSize: "12.5px",
                        fontWeight: 600,
                        color: "var(--accent-amber)",
                        padding: "6px 4px",
                      }}
                    >
                      <Layers size={13} />
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-panel">
            <div style={{ position: "relative" }}>
              <ProjectVisualPreview project={selectedProject} modal />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "9999px",
                  background: "rgba(11,11,14,0.82)",
                  border: "1px solid var(--border-strong)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--ink-primary)",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: "24px" }}>
              <div className="project-tags">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "var(--ink-primary)",
                }}
              >
                {selectedProject.title}
              </h3>
              <p
                style={{
                  marginTop: "4px",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "var(--accent-amber)",
                }}
              >
                {selectedProject.subtitle}
              </p>

              <p
                style={{
                  marginTop: "14px",
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "var(--ink-secondary)",
                }}
              >
                {selectedProject.description}
              </p>

              {selectedProject.highlights?.length > 0 && (
                <div style={{ marginTop: "20px" }}>
                  <p
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--ink-muted)",
                      marginBottom: "10px",
                    }}
                  >
                    Architecture &amp; Engineering Highlights
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          fontSize: "13.5px",
                          color: "var(--ink-primary)",
                        }}
                      >
                        <CheckCircle2
                          size={15}
                          style={{
                            flexShrink: 0,
                            marginTop: "3px",
                            color: "var(--accent-coral)",
                          }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div
                style={{
                  marginTop: "24px",
                  paddingTop: "18px",
                  borderTop: "1px solid var(--border-subtle)",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <Code2 size={14} />
                    <span>View GitHub Repo</span>
                  </a>
                )}
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-coral"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
