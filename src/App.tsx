import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import {
  ABOUT_PILLARS,
  CERTIFICATION_CATEGORIES,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP_ITEMS,
  PROFILE,
  PROJECTS,
  type ProjectItem,
  ROLE_LENSES,
  type RoleId,
  SKILL_GROUPS,
} from './data/portfolioData';
import { GithubIcon, LinkedinIcon } from './components/BrandIcons';
import { StarfieldBackground } from './components/StarfieldBackground';
import { ProjectPreview } from './components/ProjectPreview';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedRole, setSelectedRole] = useState<RoleId>('all');
  const [onlyMatchingProjects, setOnlyMatchingProjects] = useState<boolean>(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Contact quick-message helper state
  const [visitorName, setVisitorName] = useState('');
  const [visitorRole, setVisitorRole] = useState('');
  const [visitorMessage, setVisitorMessage] = useState('');
  const [copiedContact, setCopiedContact] = useState(false);

  // Sync theme attribute on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Support deep-link URL hash (#project/<slug>) or ?role=<id>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get('role') as RoleId | null;
    if (roleParam && ROLE_LENSES.some((r) => r.id === roleParam)) {
      setSelectedRole(roleParam);
    }

    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const slug = hash.replace('#project/', '').trim();
        const found = PROJECTS.find((p) => p.slug === slug) ?? null;
        setActiveProject(found);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const currentRoleLens = useMemo(
    () => ROLE_LENSES.find((r) => r.id === selectedRole) ?? ROLE_LENSES[0],
    [selectedRole]
  );

  const orderedProjects = useMemo(() => {
    if (selectedRole === 'all') return PROJECTS;
    const matching = PROJECTS.filter((p) => p.roles.includes(selectedRole));
    if (onlyMatchingProjects) return matching;
    const rest = PROJECTS.filter((p) => !p.roles.includes(selectedRole));
    return [...matching, ...rest];
  }, [selectedRole, onlyMatchingProjects]);

  const orderedExperiences = useMemo(() => {
    if (selectedRole === 'all') return EXPERIENCES;
    const matching = EXPERIENCES.filter((e) => e.roles.includes(selectedRole));
    const rest = EXPERIENCES.filter((e) => !e.roles.includes(selectedRole));
    return [...matching, ...rest];
  }, [selectedRole]);

  const openCaseStudy = (project: ProjectItem) => {
    setActiveProject(project);
    window.history.replaceState(null, '', `#project/${project.slug}`);
  };

  const closeCaseStudy = () => {
    setActiveProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects');
    }
  };

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const mailtoHref = useMemo(() => {
    const subject = visitorRole
      ? `Opportunity: ${visitorRole} — ${PROFILE.name}`
      : `Engineering Opportunity — ${PROFILE.name}`;
    const bodyLines = [
      `Hi Teju Priya,`,
      '',
      visitorMessage || 'I reviewed your portfolio and would like to connect regarding an opportunity.',
      '',
      visitorName ? `Regards,\n${visitorName}` : '',
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  }, [visitorName, visitorRole, visitorMessage]);

  const handleCopyOutreach = async () => {
    const summary = [
      `To: ${PROFILE.name} <${PROFILE.email}>`,
      visitorName ? `From: ${visitorName}` : '',
      visitorRole ? `Regarding Role: ${visitorRole}` : '',
      visitorMessage ? `Message: ${visitorMessage}` : 'Interested in discussing engineering opportunities.',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 2500);
    } catch {
      setCopiedContact(false);
    }
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <StarfieldBackground />

      {/* Top Navigation */}
      <header className="site-header">
        <nav className="nav-container" aria-label="Primary navigation">
          <a
            href="#home"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            <span className="monogram">{PROFILE.monogram}</span>
            <span className="brand-name">{PROFILE.name}</span>
          </a>

          <ul className="nav-links" role="menubar">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} role="none">
                <a
                  href={`#${item.id}`}
                  role="menuitem"
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a
              href={PROFILE.resumeFile}
              download="Teju_Priya_Kukkala_Resume.pdf"
              className="nav-resume-btn"
              title="Download Master Resume (PDF)"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'Observatory Light' : 'Cosmic Dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
            <div className="mobile-drawer-actions">
              <a
                href={PROFILE.resumeFile}
                download="Teju_Priya_Kukkala_Resume.pdf"
                className="btn btn-primary btn-sm"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeModalOpen(true);
                }}
              >
                <FileText size={15} />
                <span>Preview Master Resume</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="main-content">
        {/* HERO SECTION */}
        <section id="home" className="hero-section">
          <div className="section-inner hero-grid">
            <div className="hero-copy">
              <span className="hero-kicker">{PROFILE.heroLabel}</span>
              <h1 className="hero-name">{PROFILE.name}</h1>
              <p className="hero-headline">{PROFILE.heroHeadline}</p>
              <p className="hero-supporting">{PROFILE.heroSupporting}</p>

              <p className="hero-domains">
                {PROFILE.domains.join(' · ')}.
              </p>

              <div className="hero-meta">
                <span>
                  <MapPin size={14} /> {PROFILE.location}
                </span>
                <span>
                  <GraduationCap size={14} /> {PROFILE.degree}
                </span>
              </div>

              <div className="hero-cta-row">
                <a
                  href="#projects"
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('projects');
                  }}
                >
                  <span>Explore My Work</span>
                  <ArrowRight size={16} />
                </a>

                <a
                  href={PROFILE.resumeFile}
                  download="Teju_Priya_Kukkala_Resume.pdf"
                  className="btn btn-secondary"
                >
                  <Download size={16} />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#contact"
                  className="btn btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                >
                  <Mail size={16} />
                  <span>Contact Me</span>
                </a>
              </div>

              <div className="hero-quick-links">
                <button
                  type="button"
                  className="text-action-link"
                  onClick={() => setResumeModalOpen(true)}
                >
                  <FileText size={14} />
                  <span>Interactive Master Resume View</span>
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-action-link"
                >
                  <Mail size={14} />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-action-link"
                >
                  <LinkedinIcon size={14} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-action-link"
                >
                  <GithubIcon size={14} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="orbital-ring ring-outer" aria-hidden="true" />
              <div className="orbital-ring ring-inner" aria-hidden="true" />
              <div className="portrait-frame">
                <img
                  src={PROFILE.photoUrl}
                  alt="Portrait of Teju Priya Kukkala"
                  width={713}
                  height={1024}
                  decoding="async"
                  fetchPriority="high"
                  className="portrait-image"
                />
              </div>
              <div className="portrait-caption">
                <span className="status-dot" />
                <span>AI &amp; Software Engineering Portfolio</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & ROLE-SPECIFIC EXPLORER */}
        <section id="about" className="section-block">
          <div className="section-inner">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">01 / IDENTITY &amp; POSITIONING</span>
                <h2>Multi-Disciplinary Engineering Foundation</h2>
              </div>
              <svg
                className="constellation-ornament"
                viewBox="0 0 180 48"
                aria-hidden="true"
              >
                <path d="M8 34 L52 14 L104 28 L168 10" />
                <circle cx="8" cy="34" r="3" />
                <circle cx="52" cy="14" r="3.5" />
                <circle cx="104" cy="28" r="3" />
                <circle cx="168" cy="10" r="3.5" />
              </svg>
            </div>

            <div className="about-intro-card">
              <p className="about-lead">
                I am an early-career technology professional pursuing a{' '}
                <strong>{PROFILE.degree}</strong> — focused on building practical software and
                AI systems rather than treating tools or courses as endpoints. Across internships,
                research-track programmes, and independent engineering builds, I work across the
                stack from model retrieval and agent loops to REST APIs, databases, and TypeScript
                user interfaces.
              </p>
            </div>

            <div className="pillars-grid">
              {ABOUT_PILLARS.map((pillar) => (
                <article key={pillar.title} className="pillar-card">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </article>
              ))}
            </div>

            {/* Recruiter Role Explorer */}
            <div className="role-explorer-panel" aria-label="Role-based portfolio explorer">
              <div className="role-explorer-header">
                <div>
                  <span className="mono-badge">
                    <Compass size={13} /> RECRUITER ROLE LENS
                  </span>
                  <h3>Explore by Target Role</h3>
                  <p className="role-subtitle">
                    Select a target engineering track to spotlight the most relevant projects,
                    experiences, and skill domains below without hiding the complete portfolio.
                  </p>
                </div>
                {selectedRole !== 'all' && (
                  <label className="filter-toggle">
                    <input
                      type="checkbox"
                      checked={onlyMatchingProjects}
                      onChange={(e) => setOnlyMatchingProjects(e.target.checked)}
                    />
                    <span>Show only matching projects</span>
                  </label>
                )}
              </div>

              <div className="role-pills" role="tablist" aria-label="Target role filters">
                {ROLE_LENSES.map((lens) => (
                  <button
                    key={lens.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedRole === lens.id}
                    className={`role-pill ${selectedRole === lens.id ? 'is-selected' : ''}`}
                    onClick={() => setSelectedRole(lens.id)}
                  >
                    {lens.shortLabel}
                  </button>
                ))}
              </div>

              <div className="role-summary-box">
                <div className="role-summary-top">
                  <strong>{currentRoleLens.label}</strong>
                  <div className="target-titles-list">
                    {currentRoleLens.targetTitles.map((title) => (
                      <span key={title} className="mini-tag">
                        {title}
                      </span>
                    ))}
                  </div>
                </div>
                <p>{currentRoleLens.summary}</p>
                <ul className="role-focus-list">
                  {currentRoleLens.priorityFocus.map((point) => (
                    <li key={point}>
                      <Sparkles size={13} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION (ORBITAL TIMELINE) */}
        <section id="experience" className="section-block section-alt">
          <div className="section-inner">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">02 / ORBITAL TRAJECTORY</span>
                <h2>Internships &amp; Technical Programs</h2>
                <p className="section-lead">
                  Selected roles, internships, research-track summer programmes, and technical
                  training cohorts are explicitly distinguished for clarity and accuracy.
                </p>
              </div>
            </div>

            <div className="orbital-timeline">
              <div className="orbital-axis" aria-hidden="true" />
              {orderedExperiences.map((exp) => {
                const isRoleMatch =
                  selectedRole !== 'all' && exp.roles.includes(selectedRole);
                return (
                  <article
                    key={exp.id}
                    className={`timeline-item ${isRoleMatch ? 'is-highlighted' : ''}`}
                  >
                    <div className="timeline-marker" aria-hidden="true">
                      <span className="marker-core" />
                    </div>
                    <div className="timeline-card">
                      <div className="timeline-top">
                        <div>
                          <div className="timeline-badges">
                            <span
                              className={`exp-type-badge badge-${exp.category
                                .toLowerCase()
                                .replace(/[^a-z]+/g, '-')}`}
                            >
                              {exp.category}
                            </span>
                            {isRoleMatch && (
                              <span className="match-pill">Matches {currentRoleLens.shortLabel}</span>
                            )}
                          </div>
                          <h3>{exp.organization}</h3>
                          <p className="timeline-role">{exp.roleTitle}</p>
                        </div>
                        <span className="timeline-period">{exp.period}</span>
                      </div>

                      {exp.trackNote && (
                        <p className="timeline-note">{exp.trackNote}</p>
                      )}

                      <p className="timeline-desc">{exp.description}</p>

                      <ul className="timeline-highlights">
                        {exp.highlights.map((hl, i) => (
                          <li key={i}>{hl}</li>
                        ))}
                      </ul>

                      <div className="tech-tag-list">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="section-block">
          <div className="section-inner">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">03 / CASE STUDIES &amp; SYSTEMS</span>
                <h2>Technical Projects</h2>
                <p className="section-lead">
                  Each project includes a dedicated case study covering problem framing,
                  architecture, individual contribution, implementation, debugging, and honest
                  limitations.
                </p>
              </div>
              {selectedRole !== 'all' && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSelectedRole('all');
                    setOnlyMatchingProjects(false);
                  }}
                >
                  Reset Role Filter
                </button>
              )}
            </div>

            <div className="projects-grid">
              {orderedProjects.map((project) => {
                const isMatch =
                  selectedRole !== 'all' && project.roles.includes(selectedRole);
                return (
                  <article
                    key={project.slug}
                    className={`project-card ${isMatch ? 'is-highlighted' : ''}`}
                  >
                    <ProjectPreview
                      kind={project.previewKind}
                      title={project.title}
                      screenshotUrl={project.screenshotUrl}
                      screenshotAlt={project.screenshotAlt}
                    />

                    <div className="project-card-body">
                      <div className="project-meta-top">
                        <span className="mono-badge">{project.category}</span>
                        {isMatch && (
                          <span className="match-pill">{currentRoleLens.shortLabel}</span>
                        )}
                      </div>

                      <h3>{project.title}</h3>
                      <p className="project-problem">
                        <strong>Problem:</strong> {project.shortProblem}
                      </p>
                      <p className="project-desc">{project.description}</p>

                      <div className="tech-tag-list">
                        {project.technologies.slice(0, 6).map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <footer className="project-card-footer">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => openCaseStudy(project)}
                      >
                        <BookOpen size={14} />
                        <span>View Case Study</span>
                      </button>

                      <div className="project-ext-links">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-link-btn"
                            title={project.githubNote}
                            aria-label={`Source repository for ${project.title}`}
                          >
                            <GithubIcon size={16} />
                          </a>
                        ) : (
                          <span className="repo-status-badge" title={project.githubNote}>
                            {project.githubNote.includes('Concept') ? 'Concept / prototype' : 'Repo coming soon'}
                          </span>
                        )}
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="demo-pill-btn"
                            title={project.liveDemoNote ?? 'Open live demo'}
                            aria-label={`Live demo for ${project.title}`}
                          >
                            <ExternalLink size={14} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section-block section-alt">
          <div className="section-inner">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">04 / TECHNICAL MATRIX</span>
                <h2>Skills &amp; Engineering Stack</h2>
                <p className="section-lead">
                  Organized by functional engineering domain across AI/ML, backend services,
                  full-stack interfaces, data systems, and quality verification.
                </p>
              </div>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => {
                const isMatch =
                  selectedRole !== 'all' && group.roles.includes(selectedRole);
                return (
                  <article
                    key={group.id}
                    className={`skill-card ${isMatch ? 'is-highlighted' : ''}`}
                  >
                    <div className="skill-card-head">
                      <Code2 size={18} className="accent-icon" />
                      <div>
                        <h3>{group.title}</h3>
                        <p>{group.subtitle}</p>
                      </div>
                    </div>
                    <ul className="skill-chip-grid">
                      {group.items.map((skill) => (
                        <li key={skill} className="skill-chip">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EDUCATION, LEADERSHIP & CERTIFICATIONS */}
        <section id="education" className="section-block">
          <div className="section-inner">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">05 / ACADEMIC TRAJECTORY &amp; CREDENTIALS</span>
                <h2>Education, Leadership &amp; Certifications</h2>
              </div>
            </div>

            {/* Education Trajectory Card */}
            <div className="education-trajectory">
              <div className="trajectory-line" aria-hidden="true">
                <span className="traj-node start" />
                <span className="traj-span" />
                <span className="traj-node end" />
              </div>

              <div className="education-card">
                <div className="edu-main">
                  <span className="mono-badge">UNDERGRADUATE DEGREE</span>
                  <h3>{EDUCATION.institution}</h3>
                  <p className="edu-degree">{EDUCATION.degree}</p>
                  <ul className="edu-highlights">
                    {EDUCATION.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </div>

                <div className="edu-stats">
                  <div className="edu-stat-box">
                    <span className="stat-label">Academic Window</span>
                    <strong className="stat-value">{EDUCATION.period}</strong>
                    <span className="stat-note">{EDUCATION.periodNote}</span>
                  </div>
                  <div className="edu-stat-box">
                    <span className="stat-label">Cumulative GPA</span>
                    <strong className="stat-value">{EDUCATION.cgpa}</strong>
                    <span className="stat-note">{EDUCATION.cgpaNote}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Leadership & Community */}
            <div className="subsection-block">
              <div className="subsection-title">
                <Users size={18} className="accent-icon" />
                <h3>Leadership &amp; Community</h3>
              </div>
              <div className="leadership-grid">
                {LEADERSHIP_ITEMS.map((item) => (
                  <article key={item.id} className="leadership-card">
                    <span className="mono-badge">{item.type}</span>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Certifications & Technical Learning */}
            <div className="subsection-block">
              <div className="subsection-title">
                <Award size={18} className="accent-icon" />
                <h3>Certifications &amp; Technical Learning</h3>
              </div>
              <div className="cert-grid">
                {CERTIFICATION_CATEGORIES.map((cat) => (
                  <article key={cat.id} className="cert-card">
                    <h4>{cat.category}</h4>
                    <div className="cert-items">
                      {cat.items.map((item) => (
                        <div key={item.name} className="cert-entry">
                          <div className="cert-name">{item.name}</div>
                          <div className="cert-issuer">{item.issuer}</div>
                          <p>{item.details}</p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-block section-alt">
          <div className="section-inner">
            <div className="contact-panel">
              <div className="contact-info">
                <span className="section-kicker">06 / CONNECT</span>
                <h2>Let&apos;s Build Reliable Systems Together</h2>
                <p>
                  Open to early-career opportunities across AI &amp; Machine Learning Engineering,
                  Generative &amp; Agentic AI, Software Development (SDE / Full-Stack / Backend),
                  Data Engineering, QA/SDET, and Cloud-oriented roles.
                </p>

                <div className="contact-links-stack">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="contact-link-card"
                  >
                    <Mail size={18} />
                    <div>
                      <strong>Direct Email</strong>
                      <span>{PROFILE.email}</span>
                    </div>
                    <ExternalLink size={15} className="link-arrow" />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-card"
                  >
                    <LinkedinIcon size={18} />
                    <div>
                      <strong>LinkedIn</strong>
                      <span>linkedin.com/in/tejupriya</span>
                    </div>
                    <ExternalLink size={15} className="link-arrow" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-card"
                  >
                    <GithubIcon size={18} />
                    <div>
                      <strong>GitHub</strong>
                      <span>github.com/tejupriyakukkala-creator</span>
                    </div>
                    <ExternalLink size={15} className="link-arrow" />
                  </a>

                  <div className="contact-link-card static-card">
                    <MapPin size={18} />
                    <div>
                      <strong>Location</strong>
                      <span>{PROFILE.location}</span>
                    </div>
                  </div>
                </div>

                <div className="contact-resume-row">
                  <a
                    href={PROFILE.resumeFile}
                    download="Teju_Priya_Kukkala_Resume.pdf"
                    className="btn btn-primary"
                  >
                    <Download size={16} />
                    <span>Download Master Resume (PDF)</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setResumeModalOpen(true)}
                  >
                    <Briefcase size={16} />
                    <span>View Resume Online</span>
                  </button>
                </div>
              </div>

              <div className="contact-composer">
                <h3>Recruiter Quick Outreach</h3>
                <p className="composer-hint">
                  Prepare a structured role inquiry to copy directly for LinkedIn or email outreach.
                </p>

                <div className="form-field">
                  <label htmlFor="visitor-name">Your Name / Organization</label>
                  <input
                    id="visitor-name"
                    type="text"
                    placeholder="e.g., Hiring Manager, Engineering Team"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visitor-role">Target Position</label>
                  <input
                    id="visitor-role"
                    type="text"
                    placeholder="e.g., AI Engineer / SDE Intern / Backend Developer"
                    value={visitorRole}
                    onChange={(e) => setVisitorRole(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visitor-msg">Message or Role Details</label>
                  <textarea
                    id="visitor-msg"
                    rows={4}
                    placeholder="Share role scope, team focus, or interview link..."
                    value={visitorMessage}
                    onChange={(e) => setVisitorMessage(e.target.value)}
                  />
                </div>

                <div className="composer-actions">
                  <a href={mailtoHref} className="btn btn-primary">
                    <Mail size={16} />
                    <span>Open Email Draft</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopyOutreach}
                  >
                    {copiedContact ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copiedContact ? 'Inquiry Copied' : 'Copy Inquiry Note'}</span>
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <LinkedinIcon size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner footer-row">
          <div className="footer-brand">
            <span className="monogram">{PROFILE.monogram}</span>
            <span>
              {PROFILE.name} · Cosmic Minimalism — Engineering Beyond Boundaries
            </span>
          </div>
          <div className="footer-links">
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href={PROFILE.resumeFile}
              download="Teju_Priya_Kukkala_Resume.pdf"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyModal project={activeProject} onClose={closeCaseStudy} />
      <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}

export default App;
