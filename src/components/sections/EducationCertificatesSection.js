"use client";
import React from "react";
import { portfolioData } from "@/data/portfolioData";

export default function EducationCertificatesSection() {
  const { education, certifications } = portfolioData;

  return (
    <section id="credentials" className="section-wrapper">
      <div className="cs-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Education & Certifications</h2>
          </div>
          <span className="section-tag">Academic & Verified Credentials</span>
        </div>

        {/* Education Grid */}
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px", color: "var(--cs-ink)" }}>
          Academic Background
        </h3>
        <div className="edu-cert-grid" style={{ marginBottom: "40px" }}>
          {education.map((edu, idx) => (
            <div key={idx} className="card-item">
              <div>
                <div className="card-badge">{edu.period}</div>
                <h4 className="card-heading">{edu.degree}</h4>
                <div className="card-subtext">{edu.stream}</div>
                <p className="card-body">
                  <strong>Institution:</strong> {edu.institution}<br />
                  <strong>Board / University:</strong> {edu.university}<br />
                  <strong>CGPA:</strong> {edu.cgpa}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Grid */}
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px", color: "var(--cs-ink)" }}>
          Professional Certifications
        </h3>
        <div className="edu-cert-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="card-item">
              <div>
                <div className="card-badge">Verified Credential</div>
                <h4 className="card-heading">{cert.title}</h4>
                <div className="card-subtext">{cert.issuer}</div>
                <p className="card-body">{cert.description}</p>
                <div className="snapshot-tags" style={{ marginBottom: "16px" }}>
                  {cert.skills.map((s) => (
                    <span key={s} className="snapshot-tag">{s}</span>
                  ))}
                </div>
              </div>

              {cert.link && (
                <div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    <span>View Certificate</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
