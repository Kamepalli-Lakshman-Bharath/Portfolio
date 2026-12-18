"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export default function HeroSection() {
  const { profile, highlights, metrics, contact } = portfolioData;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [menuOpen]);

  const navItems = [
    { label: "Projects", href: "#snapshots" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Credentials", href: "#credentials" },
    { label: "About", href: "#about" },
  ];

  const linkedInUrl =
    contact.socials.find((s) => s.name === "LinkedIn")?.url ?? "#";
  const githubUrl =
    contact.socials.find((s) => s.name === "GitHub")?.url ?? "#";

  return (
    <>
      <header className="top-nav">
        <div className="cs-container">
          <div className="top-nav-inner">
            <a
              href="#"
              className="brand-badge"
              onClick={() => setMenuOpen(false)}
            >
              <span
                className="status-dot"
                title="Open to senior full-stack opportunities"
              />
              <span>{profile.name}</span>
            </a>

            <nav className="desktop-nav" aria-label="Primary navigation">
              <ul className="nav-links">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="nav-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="nav-actions">
              <a
                href={profile.resumeUrl}
                download="Lakshman_Bharath_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Download size={14} />
                <span>Resume</span>
              </a>
              <a href="#contact" className="btn-coral">
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="mobile-nav-controls">
              <a
                href={profile.resumeUrl}
                download="Lakshman_Bharath_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ padding: "7px 12px", fontSize: "12px" }}
              >
                <Download size={13} />
                <span>CV</span>
              </a>
              <button
                type="button"
                className="mobile-icon-btn"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu-backdrop ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`mobile-menu-drawer ${menuOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "14px",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <span className="brand-badge">
            <span className="status-dot" />
            <span>{profile.name}</span>
          </span>
          <button
            type="button"
            className="mobile-icon-btn"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav style={{ margin: "16px 0" }}>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid var(--border-subtle)",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} style={{ color: "var(--accent-amber)" }} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <a
            href={profile.resumeUrl}
            download="Lakshman_Bharath_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-coral"
            onClick={() => setMenuOpen(false)}
          >
            <Download size={15} />
            <span>Download Resume (PDF)</span>
          </a>
          <a
            href="#contact"
            className="btn-ghost"
            onClick={() => setMenuOpen(false)}
          >
            <span>Get in Touch</span>
          </a>
        </div>
      </div>

      <section className="hero-section">
        <div className="cs-container">
          <div className="hero-layout">
            <div>
              <Reveal delayMs={40}>
                <div className="hero-eyebrow">
                  <Sparkles size={13} style={{ color: "var(--accent-amber)" }} />
                  <span>{profile.title}</span>
                  <span>·</span>
                  <span>{profile.focus}</span>
                </div>
              </Reveal>

              <Reveal delayMs={110}>
                <h1 className="hero-headline">
                  Building <em>high-craft</em> MERN &amp; Python systems built for scale.
                </h1>
              </Reveal>

              <Reveal delayMs={180}>
                <p className="hero-subcopy">{profile.bioShort}</p>
              </Reveal>

              <Reveal delayMs={240}>
                <div className="hero-cta-row">
                  <a href="#snapshots" className="btn-coral">
                    <span>Explore Selected Work</span>
                    <ArrowDownRight size={15} />
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download="Lakshman_Bharath_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <Download size={15} />
                    <span>Download Resume</span>
                  </a>
                </div>
              </Reveal>

              <Reveal delayMs={300}>
                <div className="hero-social-pills">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-chip"
                  >
                    <GitHubIcon size={14} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-chip"
                  >
                    <LinkedInIcon size={14} />
                    <span>LinkedIn</span>
                  </a>
                  <a href={`mailto:${contact.email}`} className="hero-social-chip">
                    <Mail size={14} />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delayMs={160}>
              <div className="hero-studio-card float-slow">
                <div className="hero-avatar-stage">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      borderBottom: "1px solid rgba(255,255,255,0.07)",
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#ff5f57" }} />
                      <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#febc2e" }} />
                      <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#28c840" }} />
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "11px",
                        color: "var(--ink-muted)",
                      }}
                    >
                      engineer.config.ts
                    </span>
                  </div>

                  <pre
                    style={{
                      padding: "16px",
                      margin: 0,
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "12px",
                      lineHeight: 1.65,
                      color: "var(--ink-secondary)",
                      overflowX: "auto",
                    }}
                  >
                    <code>
                      <span style={{ color: "#ff7a64" }}>export const</span>{" "}
                      <span style={{ color: "#f4f2ee" }}>engineer</span> = {"{\n"}
                      {"  "}role:{" "}
                      <span style={{ color: "#ffb020" }}>&quot;Team Lead @ GFM NOW&quot;</span>,{"\n"}
                      {"  "}mern: [
                      <span style={{ color: "#9ae6b4" }}>&quot;Next.js&quot;</span>,{" "}
                      <span style={{ color: "#9ae6b4" }}>&quot;React&quot;</span>,{" "}
                      <span style={{ color: "#9ae6b4" }}>&quot;Node&quot;</span>,{" "}
                      <span style={{ color: "#9ae6b4" }}>&quot;MongoDB&quot;</span>],{"\n"}
                      {"  "}python: [
                      <span style={{ color: "#9ae6b4" }}>&quot;Django&quot;</span>,{" "}
                      <span style={{ color: "#9ae6b4" }}>&quot;DRF&quot;</span>,{" "}
                      <span style={{ color: "#9ae6b4" }}>&quot;Celery&quot;</span>,{" "}
                      <span style={{ color: "#9ae6b4" }}>&quot;Redis&quot;</span>],{"\n"}
                      {"  "}cloud:{" "}
                      <span style={{ color: "#ffb020" }}>&quot;AWS ECS · Lambda · Cognito&quot;</span>,{"\n"}
                      {"  "}focus:{" "}
                      <span style={{ color: "#ff7a64" }}>&quot;Scale &amp; Craft&quot;</span>
                      {"\n}"};
                    </code>
                  </pre>
                </div>

                <div className="hero-studio-meta">
                  <div>
                    <p
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "var(--ink-primary)",
                      }}
                    >
                      {profile.name}
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      Team Lead @ GFM NOW · {profile.experienceYears}
                    </p>
                  </div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "9999px",
                      background: "rgba(34, 197, 94, 0.12)",
                      border: "1px solid rgba(34, 197, 94, 0.3)",
                      color: "#86efac",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#22c55e",
                      }}
                    />
                    Active
                  </span>
                </div>

                <div className="stack-badge-row">
                  {[
                    "Next.js 16",
                    "React 19",
                    "Node.js",
                    "MongoDB",
                    "Python",
                    "Django DRF",
                    "AWS",
                  ].map((tech) => (
                    <span key={tech} className="mono-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={260}>
            <div className="metrics-strip">
              {metrics.map((m) => (
                <div key={m.label} className="metric-box">
                  <div className="metric-value">{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="highlights-grid">
            {highlights.map((item, idx) => (
              <Reveal key={item.id} delayMs={100 + idx * 80}>
                <SpotlightCard style={{ padding: "22px", height: "100%" }}>
                  <p
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--accent-amber)",
                      marginBottom: "8px",
                    }}
                  >
                    {item.label}
                  </p>
                  <h2
                    style={{
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "var(--ink-primary)",
                      marginBottom: "6px",
                    }}
                  >
                    {item.title}
                  </h2>
                  <p
                    style={{
                      fontSize: "13.5px",
                      lineHeight: 1.55,
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {item.detail}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
