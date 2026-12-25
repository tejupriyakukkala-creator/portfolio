import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  Compass,
  Cpu,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';
import { ProjectPreview } from './ProjectPreview';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="case-study-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <div className="modal-meta-row">
              <span className="mono-badge">{project.category}</span>
              <span className="status-pill">{project.status}</span>
            </div>
            <h2 id="case-study-title">{project.title}</h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={20} />
          </button>
        </header>

        <div className="modal-body">
          <div className="modal-hero-preview">
            <ProjectPreview
              kind={project.previewKind}
              title={project.title}
              screenshotUrl={project.screenshotUrl}
              screenshotAlt={project.screenshotAlt}
            />
          </div>

          <div className="case-study-grid">
            <section className="cs-block">
              <h3>
                <Compass size={16} /> Problem Statement
              </h3>
              <p>{caseStudy.problemStatement}</p>
            </section>

            <section className="cs-block">
              <h3>
                <Layers size={16} /> Why the Project Was Needed
              </h3>
              <p>{caseStudy.whyNeeded}</p>
            </section>
          </div>

          <section className="cs-block">
            <h3>
              <CheckCircle2 size={16} /> Individual Contribution
            </h3>
            <ul className="cs-list">
              {caseStudy.individualContribution.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="cs-block">
            <h3>
              <Cpu size={16} /> Architecture &amp; Workflow
            </h3>
            <div className="arch-pipeline">
              {caseStudy.architectureSteps.map((step, idx) => (
                <div key={idx} className="arch-step">
                  <div className="arch-stage">{step.stage}</div>
                  <p>{step.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="cs-block">
            <h3>Technologies Used</h3>
            <div className="tech-tag-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <div className="case-study-grid">
            <section className="cs-block">
              <h3>
                <Wrench size={16} /> Implementation Details
              </h3>
              <ul className="cs-list">
                {caseStudy.implementationDetails.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="cs-block">
              <h3>
                <AlertTriangle size={16} /> Challenges &amp; Debugging
              </h3>
              <ul className="cs-list">
                {caseStudy.challengesAndDebugging.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="cs-block cs-honest-box">
            <h3>Results &amp; Limitations</h3>
            <ul className="cs-list">
              {caseStudy.resultsAndLimitations.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <footer className="modal-footer-links">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <GithubIcon size={16} />
                <span>View Repository</span>
              </a>
            ) : (
              <span className="repo-status-badge">{project.githubNote}</span>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={16} />
                <span>Open Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <span className="demo-note">{project.githubNote}</span>
            )}
          </footer>
        </div>
      </div>
    </div>
  );
};
