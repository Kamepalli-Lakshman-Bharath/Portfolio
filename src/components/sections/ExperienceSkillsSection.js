"use client";
import React from "react";
import { portfolioData } from "@/data/portfolioData";

export default function ExperienceSkillsSection() {
  const { experience, skillsByCategory } = portfolioData;

  return (
    <section id="experience" className="section-wrapper">
      <div className="cs-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Experience & Skills</h2>
          </div>
          <span className="section-tag">Engineering Foundation</span>
        </div>

        <div className="exp-skills-grid">
          {/* Left: Work Experience */}
          <div>
            {experience.map((exp, idx) => (
              <div key={idx} className="exp-card">
                <div className="exp-header">
                  <h3 className="exp-role">{exp.role}</h3>
                  <span className="exp-period">{exp.period}</span>
                </div>
                <div className="exp-company">{exp.company} • {exp.location}</div>
                <p className="exp-desc">{exp.description}</p>

                <ul className="exp-bullets">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="exp-bullet-item">{h}</li>
                  ))}
                </ul>

                <div className="snapshot-tags" style={{ marginTop: "14px" }}>
                  {exp.skills.map((s) => (
                    <span key={s} className="snapshot-tag">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Categorized Skills */}
          <div id="skills" className="skills-container">
            {skillsByCategory.map((cat, idx) => (
              <div key={idx} className="skill-category-card">
                <h4 className="skill-cat-title">{cat.category}</h4>
                <div className="skill-pill-list">
                  {cat.items.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
