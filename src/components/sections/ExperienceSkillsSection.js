"use client";

import React from "react";
import { Briefcase, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function ExperienceSkillsSection() {
  const { experience, skillsByCategory } = portfolioData;

  return (
    <section id="experience" className="section-wrapper">
      <div className="cs-container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-kicker">Career &amp; Core Stack</p>
              <h2 className="section-title">Experience &amp; Skills</h2>
            </div>
            <span className="section-subtitle">
              3+ years · MERN, Next.js, Python Full Stack &amp; AWS
            </span>
          </div>
        </Reveal>

        <div className="exp-skills-grid">
          <div className="timeline-list">
            {experience.map((exp, idx) => (
              <Reveal key={exp.company} delayMs={idx * 80}>
                <div className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <SpotlightCard style={{ padding: "24px" }}>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                        marginBottom: "6px",
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "17.5px",
                          fontWeight: 700,
                          color: "var(--ink-primary)",
                        }}
                      >
                        {exp.role}
                      </h3>
                      <span
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "11.5px",
                          padding: "4px 10px",
                          borderRadius: "9999px",
                          background: "var(--accent-soft)",
                          border: "1px solid rgba(255, 93, 71, 0.28)",
                          color: "#ffb8a8",
                        }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "12px",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--accent-amber)",
                        marginBottom: "12px",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <Briefcase size={13} />
                        <span>{exp.company}</span>
                      </span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          color: "var(--ink-muted)",
                          fontWeight: 500,
                        }}
                      >
                        <MapPin size={12} />
                        <span>{exp.location}</span>
                      </span>
                    </div>

                    <p
                      style={{
                        fontSize: "13.5px",
                        lineHeight: 1.6,
                        color: "var(--ink-secondary)",
                        marginBottom: "14px",
                      }}
                    >
                      {exp.description}
                    </p>

                    <ul
                      style={{
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "7px",
                        marginBottom: "16px",
                      }}
                    >
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          style={{
                            position: "relative",
                            paddingLeft: "16px",
                            fontSize: "13px",
                            color: "var(--ink-secondary)",
                            lineHeight: 1.5,
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              left: "2px",
                              color: "var(--accent-coral)",
                            }}
                          >
                            ▸
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="project-tags" style={{ marginBottom: 0 }}>
                      {exp.skills.map((skill) => (
                        <span key={skill} className="project-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>

          <div
            id="skills"
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {skillsByCategory.map((cat, idx) => (
              <Reveal key={cat.category} delayMs={idx * 70}>
                <div className="skill-card">
                  <h4
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.09em",
                      color: "var(--accent-amber)",
                      marginBottom: "12px",
                    }}
                  >
                    {cat.category}
                  </h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    {cat.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
