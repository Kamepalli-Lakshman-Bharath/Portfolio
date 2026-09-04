"use client";
import React from "react";
import { portfolioData } from "@/data/portfolioData";

export default function AboutContactSection() {
  const { profile, contact } = portfolioData;

  return (
    <section id="about" className="section-wrapper">
      <div className="cs-container">
        <div className="about-grid">
          {/* Left Column */}
          <div>
            <h2 className="about-sidebar-title">About</h2>
          </div>

          {/* Right Column */}
          <div>
            <div className="about-bio-text">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Contact & Download Channels */}
            <div id="contact" className="contact-channels">
              <div style={{ marginBottom: "12px" }}>
                <a
                  href={profile.resumeUrl}
                  download="Lakshman_Bharath_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn-primary"
                  style={{ display: "inline-flex" }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download Full Resume (PDF)</span>
                </a>
              </div>

              <div className="contact-link-row">
                <div className="contact-icon-wrapper">
                  <img src="/mail-svgrepo-com.svg" alt="Email" width="16" height="16" />
                </div>
                <a href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </div>

              <div className="contact-link-row">
                <div className="contact-icon-wrapper">
                  <img src="/call-receive-svgrepo-com.svg" alt="Phone" width="16" height="16" />
                </div>
                <a href={`tel:${contact.phone.replace(/\s+/g, "")}`}>
                  {contact.phone}
                </a>
              </div>

              <div className="contact-link-row" style={{ fontSize: "14px", color: "var(--cs-ink-subtle)" }}>
                <span>📍 {contact.location}</span>
              </div>

              {/* Social Media Links */}
              <div className="socials-row">
                {contact.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                  >
                    <img src={social.icon} alt={social.name} />
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Site Footer */}
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
}
