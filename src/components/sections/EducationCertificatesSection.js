"use client";

import React from "react";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function EducationCertificatesSection() {
  const { education, certifications } = portfolioData;

  return (
    <section id="credentials" className="section-wrapper">
      <div className="cs-container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-kicker">Education &amp; Credentials</p>
              <h2 className="section-title">Academic &amp; Verified Certifications</h2>
            </div>
            <span className="section-subtitle">
              DeepLearning.AI · EdYoda · freeCodeCamp
            </span>
          </div>
        </Reveal>

        <div style={{ marginBottom: "28px" }}>
          {education.map((edu) => (
            <Reveal key={edu.degree}>
              <SpotlightCard style={{ padding: "24px" }}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "12px",
                        background: "var(--accent-amber-soft)",
                        border: "1px solid rgba(255, 176, 32, 0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--accent-amber)",
                        flexShrink: 0,
                      }}
                    >
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h3
                        style={{
                          fontSize: "17px",
                          fontWeight: 700,
                          color: "var(--ink-primary)",
                        }}
                      >
                        {edu.degree}
                      </h3>
                      <p
                        style={{
                          fontSize: "13.5px",
                          color: "var(--ink-secondary)",
                          marginTop: "2px",
                        }}
                      >
                        {edu.institution} · {edu.cgpa}
                      </p>
                    </div>
                  </div>

                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11.5px",
                      padding: "5px 12px",
                      borderRadius: "9999px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {edu.period}
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="credentials-grid">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.title} delayMs={idx * 65}>
              <SpotlightCard
                style={{
                  padding: "22px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                      marginBottom: "12px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "11px",
                        color: "var(--accent-amber)",
                      }}
                    >
                      <Award size={13} />
                      <span>{cert.issuer}</span>
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "var(--ink-primary)",
                      lineHeight: 1.35,
                      marginBottom: "8px",
                    }}
                  >
                    {cert.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.55,
                      color: "var(--ink-secondary)",
                      marginBottom: "14px",
                    }}
                  >
                    {cert.description}
                  </p>

                  <div className="project-tags" style={{ marginBottom: "16px" }}>
                    {cert.skills.map((s) => (
                      <span key={s} className="project-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      color: "var(--accent-coral)",
                      paddingTop: "12px",
                      borderTop: "1px solid var(--border-subtle)",
                    }}
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
