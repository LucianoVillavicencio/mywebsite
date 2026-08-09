import React, { useState, useEffect } from 'react';
import { FolderGit2, CheckCircle, ExternalLink, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../types/portfolio';

export const ProjectDashboard: React.FC = () => {
  const [barHeights, setBarHeights] = useState([60, 85, 45, 95, 70]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBarHeights([
        Math.floor(Math.random() * 40) + 55,
        Math.floor(Math.random() * 30) + 70,
        Math.floor(Math.random() * 50) + 40,
        Math.floor(Math.random() * 25) + 75,
        Math.floor(Math.random() * 35) + 60,
      ]);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const renderProjectPreview = (project: Project) => {
    // Si tiene estadísticas de dashboard (como el sistema de gimnasio)
    if (project.mockupStats && project.mockupStats.length > 0) {
      return (
        <div className="preview-mockup">
          <div className="mockup-header">
            <span className="mockup-dot"></span>
            <span className="mockup-dot"></span>
            <span className="mockup-dot"></span>
            <span>{project.title} — Dashboard</span>
          </div>
          <div className="mockup-body">
            <div className="mockup-stat-grid">
              {project.mockupStats.map((stat, i) => (
                <div key={i} className="stat-card">
                  <span className="num">{stat.value}</span>
                  <span className="lbl">{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="mockup-chart-placeholder">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="chart-bar"
                  style={{ height: `${h}%` }}
                  title={`Actividad: ${h}%`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Para proyectos visuales / editoriales (como Alejo Pianista u otros)
    return (
      <div className="preview-mockup visual-mockup">
        <div className="mockup-header">
          <span className="mockup-dot"></span>
          <span className="mockup-dot"></span>
          <span className="mockup-dot"></span>
          <span>{project.title} — Preview</span>
        </div>
        <div className="mockup-body visual-body">
          {project.image ? (
            <div className="mockup-image-wrap">
              <img
                src={project.image}
                alt={project.title}
                className="mockup-img"
                onError={(e) => {
                  // Fallback si la imagen aún no fue subida
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    const fallback = parent.querySelector('.mockup-fallback');
                    if (fallback) (fallback as HTMLElement).style.display = 'flex';
                  }
                }}
              />
              <div className="mockup-fallback" style={{ display: 'none' }}>
                <div className="fallback-badge"><Sparkles size={16} /> {project.category || 'Web App'}</div>
                <h4>{project.title}</h4>
                <p>{project.subtitle || 'Diseño editorial & experiencia interactiva'}</p>
              </div>
            </div>
          ) : (
            <div className="mockup-fallback-card">
              <div className="fallback-badge"><Sparkles size={16} /> {project.category || 'Web App'}</div>
              <h4>{project.title}</h4>
              <p>{project.subtitle || 'Diseño editorial & experiencia interactiva'}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="proyectos" className="section">
      <div className="container">
        <div className="section-title-wrap">
          <h2 className="section-title">
            <FolderGit2 size={26} /> Proyectos Destacados
          </h2>
          <div className="section-line"></div>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <div key={project.id} className="card project-card grid grid-2">
              <div className="project-info">
                {project.subtitle && (
                  <span className="project-year">{project.subtitle}</span>
                )}
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="project-highlights">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx}>
                        <CheckCircle size={16} /> {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="tech-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>

                {(project.demoUrl || project.githubUrl) && (
                  <div className="project-actions">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-sm"
                      >
                        <ExternalLink size={14} /> Demo en Vivo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline btn-sm"
                      >
                        <i className="fa-brands fa-github"></i> Código
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="project-preview">
                {renderProjectPreview(project)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
