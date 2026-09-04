"use client";
import React, { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolioData";

export default function HeroSection() {
  const { profile, highlights } = portfolioData;
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on Escape key or resize > 860px
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 860) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navItems = [
    { label: "Snapshots", href: "#snapshots" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Credentials", href: "#credentials" },
    { label: "About", href: "#about" },
  ];

  return (
    <>
      {/* Top Floating Navigation */}
      <header className="top-nav">
        <div className="cs-container">
          <div className="top-nav-inner">
            <a href="#" className="brand-badge" onClick={() => setMenuOpen(false)}>
              <span className="status-dot" title="Available for opportunities" />
              <span>{profile.name}</span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="desktop-nav">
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

            {/* Desktop Action Buttons */}
            <div className="nav-actions">
              <a
                href={profile.resumeUrl}
                download="Lakshman_Bharath_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-resume"
                title="Download full resume PDF"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Resume</span>
              </a>
              <a href="#contact" className="nav-cta">
                Get in Touch
              </a>
            </div>

            {/* Mobile Controls (Quick Resume + Hamburger) */}
            <div className="mobile-nav-controls">
              <a
                href={profile.resumeUrl}
                download="Lakshman_Bharath_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-quick-resume"
                title="Download Resume"
                aria-label="Download Resume"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>CV</span>
              </a>

              <button
                type="button"
                className={`mobile-nav-toggle ${menuOpen ? "is-active" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay & Drawer Menu */}
      <div
        className={`mobile-menu-backdrop ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div className={`mobile-menu-drawer ${menuOpen ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Site navigation">
        <div className="mobile-drawer-header">
          <div className="brand-badge">
            <span className="status-dot" />
            <span>{profile.name}</span>
          </div>
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="mobile-drawer-nav">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="mobile-nav-item"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer-actions">
          <a
            href={profile.resumeUrl}
            download="Lakshman_Bharath_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn-primary mobile-btn"
            onClick={() => setMenuOpen(false)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download Resume (PDF)</span>
          </a>

          <a
            href="#contact"
            className="cta-btn-secondary mobile-btn"
            onClick={() => setMenuOpen(false)}
          >
            <span>Get in Touch</span>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="cs-container">
          <div className="hero-name-pill">
            <span>{profile.title}</span>
            <span>•</span>
            <span style={{ color: "var(--cs-ink)", fontWeight: 700 }}>{profile.focus}</span>
            <span>•</span>
            <span>{profile.experienceYears}</span>
          </div>

          {/* 3D Human Walking Character Animation */}
          <div className="hero-character-stage">
            <video
              className="hero-character-video"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="3D human walking animation"
            >
              <source src={profile.avatarVideo} type="video/mp4" />
              <source src={profile.avatarMov} type="video/quicktime" />
            </video>
          </div>

          {/* Hero Tagline */}
          <h1 className="hero-tagline">
            I engineer <em>scalable web applications</em>, robust Python & MERN backends & cloud-native systems.
          </h1>

          <p className="hero-subhead">
            {profile.bioShort}
          </p>

          {/* Hero Actions (Download Resume & Contact) */}
          <div className="hero-cta-group">
            <a
              href={profile.resumeUrl}
              download="Lakshman_Bharath_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn-primary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </a>

            <a href="#snapshots" className="cta-btn-secondary">
              <span>Explore Selected Work</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
          </div>

          {/* Quick Highlight Cards */}
          <div className="highlights-grid">
            {highlights.map((item) => (
              <div key={item.id} className="highlight-card">
                <div className="highlight-label">{item.label}</div>
                <div className="highlight-title">{item.title}</div>
                <div className="highlight-detail">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
