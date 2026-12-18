"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export default function AboutContactSection() {
  const { profile, contact } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      // Ignore clipboard permission errors
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="about" className="section-wrapper">
      <div className="cs-container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-kicker">About &amp; Contact</p>
              <h2 className="section-title">Let&apos;s build something impactful</h2>
            </div>
            <span className="section-subtitle">{contact.location}</span>
          </div>
        </Reveal>

        <div className="about-bento">
          <Reveal delayMs={60}>
            <SpotlightCard style={{ padding: "28px", height: "100%" }}>
              <h3
                style={{
                  fontSize: "19px",
                  fontWeight: 700,
                  color: "var(--ink-primary)",
                  marginBottom: "16px",
                }}
              >
                Engineering Philosophy
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  fontSize: "14.5px",
                  lineHeight: 1.7,
                  color: "var(--ink-secondary)",
                }}
              >
                {profile.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delayMs={130}>
            <div id="contact" className="contact-cta-panel" style={{ height: "100%" }}>
              <p
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "11px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.09em",
                  color: "var(--accent-amber)",
                  marginBottom: "8px",
                }}
              >
                Direct Channels
              </p>
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "var(--ink-primary)",
                  marginBottom: "10px",
                }}
              >
                Available for Full-Stack &amp; Lead Roles
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "var(--ink-secondary)",
                  lineHeight: 1.6,
                  marginBottom: "20px",
                }}
              >
                Reach out for MERN Stack, Next.js, Python / Django REST, or
                cloud architecture collaborations.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  marginBottom: "22px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    background: "rgba(11, 11, 14, 0.65)",
                    border: "1px solid var(--border-subtle)",
                    minWidth: 0,
                  }}
                >
                  <a
                    href={`mailto:${contact.email}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "13.5px",
                      fontWeight: 500,
                      color: "var(--ink-primary)",
                      flex: "1 1 180px",
                      minWidth: 0,
                      overflowWrap: "anywhere",
                    }}
                  >
                    <Mail size={15} style={{ color: "var(--accent-coral)", flexShrink: 0 }} />
                    <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>
                      {contact.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-ghost"
                    style={{
                      padding: "5px 10px",
                      fontSize: "11.5px",
                      flexShrink: 0,
                    }}
                  >
                    {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedEmail ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    background: "rgba(11, 11, 14, 0.65)",
                    border: "1px solid var(--border-subtle)",
                    fontSize: "13.5px",
                    fontWeight: 500,
                    color: "var(--ink-primary)",
                  }}
                >
                  <Phone size={15} style={{ color: "var(--accent-amber)", flexShrink: 0 }} />
                  <span>{contact.phone}</span>
                </a>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    background: "rgba(11, 11, 14, 0.45)",
                    border: "1px solid var(--border-subtle)",
                    fontSize: "13px",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <MapPin size={15} style={{ color: "var(--ink-muted)", flexShrink: 0 }} />
                  <span>{contact.location}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <a
                  href={profile.resumeUrl}
                  download="Lakshman_Bharath_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-coral"
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </a>
                {contact.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    {social.name === "GitHub" ? (
                      <GitHubIcon size={14} />
                    ) : (
                      <LinkedInIcon size={14} />
                    )}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <footer
          style={{
            marginTop: "64px",
            paddingTop: "24px",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            fontSize: "12.5px",
            color: "var(--ink-muted)",
          }}
        >
          <p>
            © {new Date().getFullYear()} {profile.name} · Built with Next.js &amp;
            Vercel
          </p>
          <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11.5px" }}>
            lakshman-bharath.vercel.app
          </p>
        </footer>
      </div>
    </section>
  );
}
