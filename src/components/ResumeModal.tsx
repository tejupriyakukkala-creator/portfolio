import React, { useEffect } from 'react';
import { X, Download, Printer, MapPin, ExternalLink, Mail } from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  SKILL_GROUPS,
  LEADERSHIP_ITEMS,
  CERTIFICATION_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="case-study-modal resume-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <span className="mono-badge">
              COMPREHENSIVE MASTER RESUME (ALL DISCIPLINES)
            </span>
            <h2 id="resume-modal-title">{PROFILE.name}</h2>
          </div>
          <div className="resume-header-actions">
            <a
              href={PROFILE.resumeFile}
              download="Teju_Priya_Kukkala_Resume.pdf"
              className="btn btn-primary btn-sm"
            >
              <Download size={15} />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} />
              <span>Print</span>
            </button>
            <button
              type="button"
              className="icon-close-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        <div className="modal-body resume-sheet">
          <div className="resume-top">
            <div>
              <h3>{PROFILE.name}</h3>
              <p className="resume-subtitle">{PROFILE.positioningTitle}</p>
            </div>
            <div className="resume-links">
              <span>
                <MapPin size={13} /> {PROFILE.location}
              </span>
              <a href={`mailto:${PROFILE.email}`}>
                <Mail size={13} /> {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ExternalLink size={12} />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <section className="resume-sec">
            <h4>Profile Summary</h4>
            <p>
              Final-year B.Tech (Artificial Intelligence &amp; Machine Learning) student building
              practical AI-powered applications, self-correcting agentic coding and RAG
              workflows, backend REST APIs, and full-stack web applications. Experienced across
              internships, research-track summer programmes, and structured data/security
              pipelines with strong foundations in debugging, verification, and delivery.
            </p>
          </section>

          <section className="resume-sec">
            <h4>Education</h4>
            <div className="resume-row">
              <div>
                <strong>{EDUCATION.institution}</strong>
                <div>{EDUCATION.degree}</div>
              </div>
              <div className="resume-right">
                <span>
                  {EDUCATION.period} ({EDUCATION.periodNote})
                </span>
                <div>
                  CGPA: {EDUCATION.cgpa} ({EDUCATION.cgpaNote})
                </div>
              </div>
            </div>
            <ul className="cs-list" style={{ marginTop: '0.45rem' }}>
              {EDUCATION.highlights.map((hl, idx) => (
                <li key={idx}>{hl}</li>
              ))}
            </ul>
          </section>

          <section className="resume-sec">
            <h4>Technical Skills (Complete Portfolio Matrix)</h4>
            <div className="resume-skills-grid">
              {SKILL_GROUPS.map((g) => (
                <div key={g.id}>
                  <strong>{g.title}: </strong>
                  <span>{g.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-sec">
            <h4>Internships, Selected Roles &amp; Technical Programs</h4>
            <div className="resume-list">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="resume-item">
                  <div className="resume-row">
                    <strong>
                      {exp.organization} — {exp.roleTitle}
                    </strong>
                    <span className="mono-inline">
                      {exp.category} · {exp.period}
                    </span>
                  </div>
                  <p>{exp.description}</p>
                  <ul className="cs-list" style={{ marginTop: '0.25rem' }}>
                    {exp.highlights.map((hl, i) => (
                      <li key={i}>{hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-sec">
            <h4>Technical Projects</h4>
            <div className="resume-list">
              {PROJECTS.map((proj) => (
                <div key={proj.slug} className="resume-item">
                  <div className="resume-row">
                    <strong>{proj.title}</strong>
                    <span className="mono-inline">
                      {proj.category} · {proj.status}
                    </span>
                  </div>
                  <p>{proj.description}</p>
                  <p className="resume-tech-line">
                    <strong>Technologies:</strong> {proj.technologies.join(', ')}
                    {proj.githubUrl ? (
                      <>
                        {' '}
                        ·{' '}
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Repository
                        </a>
                      </>
                    ) : (
                      <> · {proj.githubNote}</>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-sec">
            <h4>Leadership &amp; Community</h4>
            <div className="resume-list">
              {LEADERSHIP_ITEMS.map((item) => (
                <div key={item.id} className="resume-item">
                  <div className="resume-row">
                    <strong>{item.title}</strong>
                    <span className="mono-inline">{item.type}</span>
                  </div>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-sec">
            <h4>Certifications &amp; Technical Learning</h4>
            <div className="resume-list">
              {CERTIFICATION_CATEGORIES.map((cat) => (
                <div key={cat.id} className="resume-item">
                  <strong>{cat.category}: </strong>
                  <span>
                    {cat.items
                      .map((it) => `${it.name} (${it.issuer})`)
                      .join(' · ')}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
