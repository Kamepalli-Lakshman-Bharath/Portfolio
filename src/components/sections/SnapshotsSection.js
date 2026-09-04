"use client";
import React from "react";
import { portfolioData } from "@/data/portfolioData";

export default function SnapshotsSection() {
  const { projects } = portfolioData;

  return (
    <section id="snapshots" className="section-wrapper">
      <div className="cs-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Snapshots</h2>
          </div>
          <span className="section-tag">{projects.length} Selected Projects</span>
        </div>

        <div className="snapshots-grid">
          {projects.map((project) => (
            <div key={project.id} className="snapshot-card">
              <div className="snapshot-media">
                <img
                  src={project.image}
                  alt={project.title}
                  className="snapshot-image"
                  loading="lazy"
                />
              </div>

              <div className="snapshot-content">
                <div className="snapshot-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="snapshot-tag">{tag}</span>
                  ))}
                </div>

                <h3 className="snapshot-title">{project.title}</h3>
                <p className="snapshot-desc">{project.description}</p>

                <div className="snapshot-actions">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn action-btn-primary"
                    >
                      <span>Live App</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn action-btn-secondary"
                    >
                      <img src="/github-svgrepo-com.svg" alt="GitHub" width="14" height="14" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
